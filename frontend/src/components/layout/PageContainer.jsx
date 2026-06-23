/**
 * PageContainer
 * Structural layout wrapper that handles page spacing, responsive sizing constraints, and animations.
 */
export const PageContainer = ({ children, className = '' }) => {
  return (
    <div className={`max-w-[1440px] mx-auto w-full space-y-8 pb-12 animate-fade-in ${className}`}>
      {children}
    </div>
  );
};

export default PageContainer;
