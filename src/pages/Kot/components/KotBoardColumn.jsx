import React, { memo } from 'react';
import { Empty } from 'antd';
import { KotTicketCard } from './KotTicketCard.jsx';
/** Single open Kanban status column displaying KOT tickets for one workflow stage. */
export const KotBoardColumn = memo(({ title, status, tickets, stationFilter, nowTick, formatElapsed, onPrint, onCancel, onAdvanceStatus, }) => (<section className={`kot-column kot-column--${status}`} aria-label={title}>
    <header className="kot-column__head">
      <span className="kot-column__title">{title}</span>
      <span className="kot-column__count">{tickets.length}</span>
    </header>

    <div className="kot-column__list">
      {tickets.length === 0 ? (<div className="kot-column__empty">
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={`No ${title.toLowerCase()} tickets`}/>
        </div>) : (tickets.map((ticket) => (<KotTicketCard key={ticket.id} ticket={ticket} stationFilter={stationFilter} nowTick={nowTick} elapsedLabel={formatElapsed(ticket.createdAt)} onPrint={onPrint} onCancel={onCancel} onAdvanceStatus={onAdvanceStatus}/>)))}
    </div>
  </section>));
