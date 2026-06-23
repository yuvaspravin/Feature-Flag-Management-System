import React from 'react';
import { Table } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

export const OrganizationTable = React.memo(({ dataSource, loading, onEdit, onDelete }) => {
  const columns = [
    {
      title: 'Organization Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <span className="font-semibold text-text-base">{text}</span>,
    },
    {
      title: 'Created Date',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (text, record) => (
        <span className="font-mono text-xs text-text-muted">
          {record?.createdAt?.split('T')[0] || '2026-06-22'}
        </span>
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
            title="Edit Organization"
          >
            <EditOutlined className="text-sm" />
          </button>
          <button
            onClick={() => onDelete(record)}
            className="text-text-muted hover:text-danger cursor-pointer p-1 rounded hover:bg-red-50 transition-smooth flex items-center justify-center"
            title="Delete Organization"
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

OrganizationTable.displayName = 'OrganizationTable';

export default OrganizationTable;
