import React from 'react';
import { Button, Card, Space, Switch, Tag } from 'antd';
import { DisconnectOutlined, LinkOutlined, LoadingOutlined, SoundOutlined, WifiOutlined, } from '@ant-design/icons';
/** Top connection & action bar displaying SignalR / local pairing health. */
export const KotStatusBar = ({ connectionState, connectionLabel, pairingCode, connectionDetail, soundEnabled, onSoundToggle, onOpenPairModal, onOpenKdsWindow, }) => {
    const isLive = connectionState === 'connected' || connectionState === 'local-paired';
    const isConnecting = connectionState === 'connecting' || connectionState === 'reconnecting';
    const statusIcon = isConnecting ? (<LoadingOutlined spin/>) : connectionState === 'error' ? (<DisconnectOutlined />) : (<WifiOutlined />);
    return (<Card size="small" className="kot-bar">
      <div className="kot-bar__row">
        <Space wrap size={10}>
          <Tag icon={statusIcon} className={`kot-status-tag ${isLive ? 'kot-status-tag--live' : ''}`}>
            {connectionLabel}
          </Tag>
          <span className="kot-pair-info">
            Pair Code: <strong>{pairingCode}</strong>
            {connectionDetail ? ` · ${connectionDetail}` : ''}
          </span>
        </Space>

        <Space wrap size={10}>
          <Space size={5}>
            <SoundOutlined className="kot-pair-info"/>
            <span className="kot-pair-info">Sound</span>
            <Switch size="small" checked={soundEnabled} onChange={onSoundToggle}/>
          </Space>
          <Button size="small" icon={<LinkOutlined />} onClick={onOpenPairModal}>
            SignalR / Pair Setup
          </Button>
          <Button size="small" type="primary" onClick={onOpenKdsWindow}>
            Open Kitchen Screen
          </Button>
        </Space>
      </div>
    </Card>);
};
