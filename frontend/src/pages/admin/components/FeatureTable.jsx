import React from 'react';
import { Table, Switch } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';
import StatusBadge from '../../../components/common/StatusBadge';

export const FeatureTable = React.memo(({
  dataSource,
  loading,
  onEdit,
  onDelete,
  onToggleStatus,
}) => {
  const columns = [
    {
      title: 'Feature Name & Key',
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <div className="flex flex-col text-left">
          <span className="font-semibold text-text-base">{record?.name}</span>
          <span className="text-[10px] text-text-muted font-mono mt-0.5">{record?.featureKey}</span>
        </div>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'enabled',
      key: 'enabled',
      render: (enabled, record) => (
        <div className="flex items-center gap-3">
          <StatusBadge status={record?.enabled ? 'ACTIVE' : 'INACTIVE'} />
          <Switch
            checked={record?.enabled}
            onChange={() => onToggleStatus(record?.id, record?.name, record?.featureKey, record?.enabled)}
          />
        </div>
      ),
    },
    {
      title: 'Created Date',
      dataIndex: 'createdDate',
      key: 'createdDate',
      render: (text, record) => (
        <span className="font-mono text-xs text-text-muted">{record?.createdDate}</span>
      ),
    },
    {
      title: 'Updated Date',
      dataIndex: 'updatedDate',
      key: 'updatedDate',
      render: (text, record) => (
        <span className="font-mono text-xs text-text-muted">{record?.updatedDate}</span>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      align: 'right',
      render: (text, record) => (
        <div className="flex items-center justify-end gap-3 select-none">
          <button
            onClick={() => onEdit(record)}
            className="text-text-muted hover:text-text-base cursor-pointer p-1 rounded hover:bg-slate-100 transition-smooth flex items-center justify-center"
            title="Edit Feature"
          >
            <EditOutlined className="text-sm" />
          </button>
          <button
            onClick={() => onDelete(record)}
            className="text-text-muted hover:text-danger cursor-pointer p-1 rounded hover:bg-red-50/75 transition-smooth flex items-center justify-center"
            title="Delete Feature"
          >
            <DeleteOutlined className="text-sm" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <Table
      dataSource={dataSource}
      columns={columns}
      rowKey="id"
      loading={loading}
      pagination={{ pageSize: 5, showSizeChanger: false }}
      className="custom-antd-table"
    />
  );
});

FeatureTable.displayName = 'FeatureTable';

export default FeatureTable;
