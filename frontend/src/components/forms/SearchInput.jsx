import { SearchOutlined, CloseOutlined } from '@ant-design/icons';

/**
 * SearchInput
 * Text field optimized for searching, filtering table lists.
 */
export const SearchInput = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
  onClear,
  ...props
}) => {
  return (
    <div className={`relative w-full max-w-sm ${className}`}>
      
      {/* Search Lens Icon */}
      <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted text-sm">
        <SearchOutlined />
      </span>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full text-sm pl-9 pr-8 py-2.5 bg-white border border-slate-200/80 rounded-custom-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-primary hover:border-slate-300 transition-smooth"
        {...props}
      />

      {/* Clear Button Trigger */}
      {value && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-text-base cursor-pointer text-xs select-none"
          title="Clear search query"
        >
          <CloseOutlined className="text-[10px]" />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
