import React from 'react';
import { Button, Input, Popconfirm, Select, Space, Table, Typography } from 'antd';
import { DownloadOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
/** Products Master tab: filter controls, bulk actions toolbar, and menu items table. */
export const ProductsMasterTab = ({ search, onSearchChange, catFilter, onCatFilterChange, dietFilter, onDietFilterChange, stockFilter, onStockFilterChange, categoryNames, selectedRowKeys, onSelectedRowKeysChange, bulkMoveCat, onBulkMoveCategory, onBulkEnable, onBulkDelete, onExportCsv, onOpenAddProduct, columns, filteredProducts, }) => (<>
    <div className="filter-bar">
      <Input prefix={<SearchOutlined />} placeholder="Search product name..." allowClear value={search} onChange={(e) => onSearchChange(e.target.value)} className="filter-bar__search"/>
      <Select value={catFilter} onChange={onCatFilterChange} className="filter-bar__select" options={['All', ...categoryNames].map((c) => ({ label: c, value: c }))}/>
      <Select value={dietFilter} onChange={onDietFilterChange} className="filter-bar__select" options={[
        { label: 'All Diet', value: 'all' },
        { label: 'Veg', value: 'veg' },
        { label: 'Non-Veg', value: 'nonveg' },
    ]}/>
      <Select value={stockFilter} onChange={onStockFilterChange} className="filter-bar__select" options={[
        { label: 'All Stock', value: 'all' },
        { label: 'In Stock', value: 'in' },
        { label: 'Low Stock', value: 'low' },
        { label: 'Out of Stock', value: 'out' },
    ]}/>
      <Space wrap size={6}>
        <Button icon={<DownloadOutlined />} onClick={onExportCsv}>
          CSV
        </Button>
        <Button type="primary" icon={<PlusOutlined />} onClick={onOpenAddProduct}>
          Add Product
        </Button>
      </Space>
    </div>

    {selectedRowKeys.length > 0 && (<div className="master-bulk-bar">
        <Typography.Text strong>{selectedRowKeys.length} selected</Typography.Text>
        <Space wrap size={6}>
          <Button size="small" onClick={() => onBulkEnable(true)}>
            Enable
          </Button>
          <Button size="small" onClick={() => onBulkEnable(false)}>
            Disable
          </Button>
          <Select size="small" placeholder="Move category..." value={bulkMoveCat} className="master-bulk-select" onChange={onBulkMoveCategory} options={categoryNames.map((c) => ({ label: c, value: c }))}/>
          <Popconfirm title={`Delete ${selectedRowKeys.length} selected products?`} onConfirm={onBulkDelete}>
            <Button size="small" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      </div>)}

    <Table rowKey="id" rowSelection={{
        selectedRowKeys,
        onChange: onSelectedRowKeysChange,
    }} columns={columns} dataSource={filteredProducts} pagination={{ pageSize: 10, showSizeChanger: false }} scroll={{ x: 760 }} size="small"/>
  </>);
