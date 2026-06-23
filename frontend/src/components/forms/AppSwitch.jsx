import { Controller } from 'react-hook-form';
import { Switch } from 'antd';

/**
 * AppSwitch
 * Wraps Ant Design Switch into a layout wrapper using react-hook-form Controller.
 */
export const AppSwitch = ({
  name,
  control,
  label,
  helperText,
  className = '',
}) => {
  return (
    <div className={`flex items-center justify-between p-3.5 bg-emerald-50/20 border border-emerald-500/10 rounded-custom select-none ${className}`}>
      <div className="text-left space-y-1">
        {label && (
          <label className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase block leading-none">
            {label}
          </label>
        )}
        {helperText && (
          <span className="text-[10px] text-text-muted block leading-normal">
            {helperText}
          </span>
        )}
      </div>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Switch
            checked={field.value}
            onChange={field.onChange}
            className="bg-slate-300"
          />
        )}
      />
    </div>
  );
};

export default AppSwitch;
