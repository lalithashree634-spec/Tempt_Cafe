import React from 'react';
import { Button, Table, Typography } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
/** Categories Master tab displaying category ordering, icons, and active status. */
export const CategoriesMasterTab = ({ categories, columns, onOpenAddCategory, }) => (<>
    <div className="master-cat-head">
      <Typography.Text type="secondary" className="owner-gate__desc">
        Control POS display order, icons, and active status.
      </Typography.Text>
      <Button type="primary" icon={<PlusOutlined />} onClick={onOpenAddCategory}>
        Add Category
      </Button>
    </div>
    <Table rowKey="id" columns={columns} dataSource={categories} pagination={false} scroll={{ x: 640 }} size="small"/>
  </>);
