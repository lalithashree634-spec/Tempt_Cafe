import { useEffect } from 'react';
import { App as AntdApp } from 'antd';
/** Subscribes to realtime KOT notices inside AntdApp context for themed toasts. */
export const KotNoticeListener = ({ notice }) => {
    const { message: appMessage } = AntdApp.useApp();
    useEffect(() => {
        if (!notice)
            return;
        if (notice.type === 'success')
            appMessage.success(notice.text);
        else
            appMessage.info(notice.text);
    }, [notice, appMessage]);
    return null;
};
