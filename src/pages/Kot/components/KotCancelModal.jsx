import React from 'react';
import { Input, Modal } from 'antd';
/** Confirmation modal to capture cancellation reason for a KOT ticket. */
export const KotCancelModal = ({ ticket, reason, onReasonChange, onCancel, onConfirm, }) => (<Modal open={Boolean(ticket)} title={`Cancel ${ticket?.kotNo ?? ''}`} onCancel={onCancel} onOk={onConfirm} okText="Cancel KOT" okButtonProps={{ danger: true }} width={380}>
    <Input placeholder="Reason (e.g. Customer cancelled)" value={reason} onChange={(e) => onReasonChange(e.target.value)}/>
  </Modal>);
