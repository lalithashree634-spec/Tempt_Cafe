import dayjs from 'dayjs';
import { roundMoney } from './billing.js';
export function filterOrdersByPreset(orders, preset, customRange) {
    const now = dayjs();
    return orders.filter((o) => {
        const created = dayjs(o.createdAt);
        if (preset === 'today')
            return created.isSame(now, 'day');
        if (preset === 'yesterday')
            return created.isSame(now.subtract(1, 'day'), 'day');
        if (preset === '7d')
            return !created.isBefore(now.subtract(6, 'day').startOf('day'));
        if (preset === '30d')
            return !created.isBefore(now.subtract(29, 'day').startOf('day'));
        if (preset === 'custom' && customRange?.[0] && customRange?.[1]) {
            return (!created.isBefore(customRange[0].startOf('day')) &&
                !created.isAfter(customRange[1].endOf('day')));
        }
        return true;
    });
}
export function buildPosReport(filteredOrders, menu) {
    const menuById = new Map(menu.map((m) => [m.id, m]));
    let paidCount = 0;
    let voidedCount = 0;
    let voidedTotal = 0;
    let grossSubtotal = 0;
    let totalDiscount = 0;
    let totalTax = 0;
    let totalRoundOff = 0;
    let totalCollected = 0;
    let estTotalCost = 0;
    let cashTotal = 0;
    let upiTotal = 0;
    let cardTotal = 0;
    const orderTypeBreakdown = {
        'dine-in': { count: 0, total: 0 },
        takeaway: { count: 0, total: 0 },
        delivery: { count: 0, total: 0 },
    };
    const itemMap = new Map();
    const categoryMap = new Map();
    const dailyMap = new Map();
    const gstMap = new Map();
    const hourMap = new Map();
    for (const o of filteredOrders) {
        const dateKey = dayjs(o.createdAt).format('YYYY-MM-DD');
        const daily = dailyMap.get(dateKey) ?? {
            date: dateKey,
            label: dayjs(o.createdAt).format('DD MMM YYYY'),
            bills: 0,
            voided: 0,
            subtotal: 0,
            discount: 0,
            tax: 0,
            total: 0,
            cash: 0,
            upi: 0,
            card: 0,
        };
        if (o.status === 'voided') {
            voidedCount += 1;
            voidedTotal += o.total;
            daily.voided += 1;
            dailyMap.set(dateKey, daily);
            continue;
        }
        paidCount += 1;
        grossSubtotal += o.subtotal;
        totalDiscount += o.discountAmount;
        totalTax += o.taxAmount;
        totalRoundOff += o.roundOff;
        totalCollected += o.total;
        cashTotal += o.paymentSplit.cash;
        upiTotal += o.paymentSplit.upi;
        cardTotal += o.paymentSplit.card;
        orderTypeBreakdown[o.orderType].count += 1;
        orderTypeBreakdown[o.orderType].total = roundMoney(orderTypeBreakdown[o.orderType].total + o.total);
        daily.bills += 1;
        daily.subtotal = roundMoney(daily.subtotal + o.subtotal);
        daily.discount = roundMoney(daily.discount + o.discountAmount);
        daily.tax = roundMoney(daily.tax + o.taxAmount);
        daily.total = roundMoney(daily.total + o.total);
        daily.cash = roundMoney(daily.cash + o.paymentSplit.cash);
        daily.upi = roundMoney(daily.upi + o.paymentSplit.upi);
        daily.card = roundMoney(daily.card + o.paymentSplit.card);
        dailyMap.set(dateKey, daily);
        const hr = dayjs(o.createdAt).hour();
        const hBucket = hourMap.get(hr) ?? { bills: 0, total: 0 };
        hBucket.bills += 1;
        hBucket.total = roundMoney(hBucket.total + o.total);
        hourMap.set(hr, hBucket);
        const discountRatio = o.subtotal > 0 ? Math.max(0, (o.subtotal - o.discountAmount) / o.subtotal) : 1;
        for (const line of o.items) {
            const prod = menuById.get(line.menuItemId);
            const category = prod?.category ?? 'Other';
            const lineGross = roundMoney(line.price * line.qty);
            const lineNetTaxable = roundMoney(lineGross * discountRatio);
            const unitCost = prod?.costPrice ?? 0;
            const lineCost = roundMoney(unitCost * line.qty);
            estTotalCost += lineCost;
            const curItem = itemMap.get(line.name) ?? {
                key: line.name,
                name: line.name,
                category,
                qty: 0,
                grossRevenue: 0,
                estCost: 0,
                estProfit: 0,
            };
            curItem.qty += line.qty;
            curItem.grossRevenue = roundMoney(curItem.grossRevenue + lineGross);
            curItem.estCost = roundMoney(curItem.estCost + lineCost);
            curItem.estProfit = roundMoney(curItem.grossRevenue - curItem.estCost);
            itemMap.set(line.name, curItem);
            const curCat = categoryMap.get(category) ?? { qty: 0, revenue: 0 };
            curCat.qty += line.qty;
            curCat.revenue = roundMoney(curCat.revenue + lineGross);
            categoryMap.set(category, curCat);
            if (o.taxAmount > 0 || line.taxRate > 0) {
                const rate = o.taxAmount > 0 ? line.taxRate : 0;
                const curGst = gstMap.get(rate) ?? { taxable: 0, tax: 0 };
                curGst.taxable = roundMoney(curGst.taxable + lineNetTaxable);
                curGst.tax = roundMoney(curGst.tax + (lineNetTaxable * rate) / 100);
                gstMap.set(rate, curGst);
            }
        }
    }
    const netTaxable = roundMoney(grossSubtotal - totalDiscount);
    const roundedCollected = roundMoney(totalCollected);
    const roundedSubtotal = roundMoney(grossSubtotal);
    const roundedCost = roundMoney(estTotalCost);
    const estGrossProfit = roundMoney(netTaxable - roundedCost);
    const totalCatRev = Array.from(categoryMap.values()).reduce((s, c) => s + c.revenue, 0);
    const categoryRows = Array.from(categoryMap.entries())
        .map(([category, data]) => ({
        category,
        qty: data.qty,
        revenue: data.revenue,
        sharePct: totalCatRev > 0 ? Math.round((data.revenue / totalCatRev) * 100) : 0,
    }))
        .sort((a, b) => b.revenue - a.revenue);
    const itemRows = Array.from(itemMap.values()).sort((a, b) => b.grossRevenue - a.grossRevenue);
    const dailyRows = Array.from(dailyMap.values()).sort((a, b) => b.date.localeCompare(a.date));
    const gstRows = Array.from(gstMap.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([rate, data]) => {
        const totalSlabTax = roundMoney(data.tax);
        const cgst = roundMoney(totalSlabTax / 2);
        const sgst = roundMoney(totalSlabTax - cgst);
        return {
            rate,
            taxable: data.taxable,
            cgst,
            sgst,
            totalTax: totalSlabTax,
        };
    });
    const hourlyBuckets = Array.from(hourMap.entries())
        .sort((a, b) => a[0] - b[0])
        .map(([hour, data]) => ({
        hour,
        label: dayjs().hour(hour).minute(0).format('hh A'),
        bills: data.bills,
        total: data.total,
    }));
    return {
        paidCount,
        voidedCount,
        voidedTotal: roundMoney(voidedTotal),
        grossSubtotal: roundedSubtotal,
        totalDiscount: roundMoney(totalDiscount),
        netTaxable,
        totalTax: roundMoney(totalTax),
        cgstTotal: roundMoney(totalTax / 2),
        sgstTotal: roundMoney(totalTax - roundMoney(totalTax / 2)),
        totalRoundOff: roundMoney(totalRoundOff),
        totalCollected: roundedCollected,
        avgBill: paidCount > 0 ? roundMoney(roundedCollected / paidCount) : 0,
        estTotalCost: roundedCost,
        estGrossProfit,
        profitMarginPct: netTaxable > 0 ? Math.round((estGrossProfit / netTaxable) * 100) : 0,
        cashTotal: roundMoney(cashTotal),
        upiTotal: roundMoney(upiTotal),
        cardTotal: roundMoney(cardTotal),
        orderTypeBreakdown,
        categoryRows,
        itemRows,
        dailyRows,
        gstRows,
        hourlyBuckets,
    };
}
