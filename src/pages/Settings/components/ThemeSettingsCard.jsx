import React from 'react';
import { Button, Card, Col, ColorPicker, Divider, Row, Segmented, Space, Tag, Typography } from 'antd';
import { BgColorsOutlined, CheckOutlined } from '@ant-design/icons';
import { THEME_PRESETS } from '../../../js/utils/themes.js';
const COLOR_SWATCHES = [
    {
        label: 'Recommended Accents & Surfaces',
        colors: [
            '#18181b',
            '#7c2d12',
            '#15803d',
            '#f59e0b',
            '#0f172a',
            '#14532d',
            '#1e3a8a',
            '#b91c1c',
            '#ffffff',
            '#f4f4f5',
            '#f5f2ed',
            '#0e1015',
            '#161922',
            '#111113',
        ],
    },
];
/** Theme preset selector and live color token customizer card. */
export const ThemeSettingsCard = ({ currentTheme, onApplyPreset, onResetDefault, onUpdateTheme, }) => (<Card title={<Space>
        <BgColorsOutlined />
        <span>Theme &amp; Custom Colors</span>
        <Tag>{currentTheme.presetId === 'custom' ? 'Custom' : 'Preset'}</Tag>
      </Space>} extra={<Button size="small" onClick={onResetDefault}>
        Reset Default
      </Button>}>
    <Typography.Text type="secondary" className="theme-intro">
      Choose one of the {THEME_PRESETS.length} default themes or pick your own custom colors below:
    </Typography.Text>

    <Row gutter={[10, 10]} className="theme-preset-row">
      {THEME_PRESETS.map((preset) => {
        const selected = currentTheme.presetId === preset.id;
        return (<Col xs={24} sm={12} lg={8} key={preset.id}>
            <button type="button" onClick={() => onApplyPreset(preset)} className={`theme-preset-card ${selected ? 'theme-preset-card--active' : ''}`}>
              <div className="theme-preset-card__info">
                <div className={`theme-preset-swatch theme-preset-swatch--${preset.id}`}>
                  <span className="theme-preset-swatch__bar theme-preset-swatch__bar--surface"/>
                  <span className="theme-preset-swatch__bar theme-preset-swatch__bar--primary"/>
                </div>
                <div>
                  <div className="theme-preset-card__name">{preset.name}</div>
                  <div className="theme-preset-card__sub">{preset.subtitle}</div>
                </div>
              </div>
              {selected && <CheckOutlined className="theme-preset-card__check"/>}
            </button>
          </Col>);
    })}
    </Row>

    <Divider className="settings-divider"/>

    <Row gutter={[12, 12]} align="middle">
      <Col xs={24} sm={12} md={4}>
        <div className="theme-field-label">Base Mode</div>
        <Segmented size="small" value={currentTheme.mode} onChange={(v) => {
        const mode = v;
        onUpdateTheme({
            presetId: 'custom',
            mode,
            bgBase: mode === 'dark' ? '#0e1015' : '#f4f4f5',
            bgSurface: mode === 'dark' ? '#161922' : '#ffffff',
            textPrimary: mode === 'dark' ? '#f4f4f5' : '#111113',
        });
    }} options={[
        { label: 'Light', value: 'light' },
        { label: 'Dark', value: 'dark' },
    ]}/>
      </Col>

      <Col xs={12} sm={6} md={5}>
        <div className="theme-field-label">Primary / Button</div>
        <ColorPicker showText presets={COLOR_SWATCHES} value={currentTheme.primaryColor} onChangeComplete={(c) => onUpdateTheme({ presetId: 'custom', primaryColor: c.toHexString() })}/>
      </Col>

      <Col xs={12} sm={6} md={5}>
        <div className="theme-field-label">Background Canvas</div>
        <ColorPicker showText presets={COLOR_SWATCHES} value={currentTheme.bgBase} onChangeComplete={(c) => onUpdateTheme({ presetId: 'custom', bgBase: c.toHexString() })}/>
      </Col>

      <Col xs={12} sm={6} md={5}>
        <div className="theme-field-label">Cards &amp; Sidebar</div>
        <ColorPicker showText presets={COLOR_SWATCHES} value={currentTheme.bgSurface} onChangeComplete={(c) => onUpdateTheme({ presetId: 'custom', bgSurface: c.toHexString() })}/>
      </Col>

      <Col xs={12} sm={6} md={5}>
        <div className="theme-field-label">Text Color</div>
        <ColorPicker showText presets={COLOR_SWATCHES} value={currentTheme.textPrimary} onChangeComplete={(c) => onUpdateTheme({ presetId: 'custom', textPrimary: c.toHexString() })}/>
      </Col>
    </Row>
  </Card>);
