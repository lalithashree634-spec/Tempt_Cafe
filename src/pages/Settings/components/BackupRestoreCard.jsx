import React from 'react';
import { Button, Card, Divider, Popconfirm, Space, Typography } from 'antd';
import { DownloadOutlined, ReloadOutlined, UploadOutlined } from '@ant-design/icons';
/** Local storage JSON export/import and mock data reset panel. */
export const BackupRestoreCard = ({ fileInputRef, restoring = false, onExportBackup, onImportFile, onResetDemo, }) => (<Card title="Data Safety & Offline Backup">
    <Space direction="vertical" className="w-full" size={12}>
      <Typography.Text type="secondary" className="owner-gate__desc">
        All bills and menu items are stored locally on this device so billing works at top speed
        even without internet. Download a daily JSON backup for complete safety.
      </Typography.Text>

      <Button block type="primary" icon={<DownloadOutlined />} onClick={onExportBackup}>
        Download Full Backup (.json)
      </Button>

      <Button block icon={<UploadOutlined />} loading={restoring} onClick={() => fileInputRef.current?.click()}>
        Restore From Backup (.json)
      </Button>
      <input ref={fileInputRef} type="file" accept="application/json,.json" hidden className="hidden-input" onChange={onImportFile}/>

      <Divider className="settings-divider"/>

      <Popconfirm title="Reset all data to Mock JSON defaults?" description="Export a backup first if you want to keep existing bills." onConfirm={onResetDemo}>
        <Button block danger icon={<ReloadOutlined />}>
          Reset to Mock JSON Data
        </Button>
      </Popconfirm>
    </Space>
  </Card>);
