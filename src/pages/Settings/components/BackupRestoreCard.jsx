import React from 'react';
import { Button, Card, Divider, Popconfirm, Space, Tag, Typography } from 'antd';
import { CloudSyncOutlined, DatabaseOutlined, DownloadOutlined, ReloadOutlined, UploadOutlined } from '@ant-design/icons';
/** SQLite database sync status & JSON export/import backup panel. */
export const BackupRestoreCard = ({ fileInputRef, restoring = false, dbStatus = 'connected', onSyncDb, onExportBackup, onImportFile, onResetDemo, }) => (<Card title={<Space>
      <DatabaseOutlined />
      <span>Database &amp; Backup</span>
      <Tag color={dbStatus === 'connected' ? 'green' : dbStatus === 'syncing' ? 'blue' : 'orange'}>
        {dbStatus === 'connected' ? 'SQLite Connected' : dbStatus === 'syncing' ? 'Syncing...' : 'Offline Cache'}
      </Tag>
    </Space>}>
    <Space direction="vertical" className="w-full" size={12}>
      <Typography.Text type="secondary" className="owner-gate__desc">
        All bills, menu items, and staff accounts are stored in SQLite (<code>data/temptcafe.db</code>) with local fallback cache.
      </Typography.Text>

      <Button block icon={<CloudSyncOutlined />} loading={dbStatus === 'syncing'} onClick={onSyncDb}>
        Sync with SQLite Database
      </Button>

      <Button block type="primary" icon={<DownloadOutlined />} onClick={onExportBackup}>
        Download Full Backup (.json)
      </Button>

      <Button block icon={<UploadOutlined />} loading={restoring} onClick={() => fileInputRef.current?.click()}>
        Restore From Backup (.json)
      </Button>
      <input ref={fileInputRef} type="file" accept="application/json,.json" hidden className="hidden-input" onChange={onImportFile}/>

      <Divider className="settings-divider"/>

      <Popconfirm title="Reset all data to Tempt Cafe defaults?" description="Export a backup first if you want to keep existing bills." onConfirm={onResetDemo}>
        <Button block danger icon={<ReloadOutlined />}>
          Reset to Default Menu
        </Button>
      </Popconfirm>
    </Space>
  </Card>);
