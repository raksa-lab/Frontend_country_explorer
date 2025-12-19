import * as React from "react";

// Lightweight runtime shim for recharts components used in the admin analytics section.
// These are intentionally minimal: they act as simple layout containers so the rest
// of the UI can render without the external dependency.

export const ResponsiveContainer: React.FC<any> = ({ width = "100%", height = 300, children, style, ...props }) => {
  const containerStyle: React.CSSProperties = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
    ...style,
  };
  return (
    <div style={containerStyle} {...props}>
      {children}
    </div>
  );
};

export const BarChart: React.FC<any> = ({ children, ...props }) => {
  return <div className="w-full h-full">{children}</div>;
};

export const Bar: React.FC<any> = ({ children, ...props }) => {
  return <div className="">{children}</div>;
};

export const PieChart: React.FC<any> = ({ children, ...props }) => {
  return <div className="w-full h-full">{children}</div>;
};

export const Pie: React.FC<any> = ({ children, ...props }) => {
  return <div className="">{children}</div>;
};

export const Cell: React.FC<any> = ({ children, ...props }) => {
  return <span style={{ display: 'none' }}>{children}</span>;
};

export const XAxis: React.FC<any> = (_props) => null;
export const YAxis: React.FC<any> = (_props) => null;
export const CartesianGrid: React.FC<any> = (_props) => null;
export const Tooltip: React.FC<any> = (_props) => null;

export default {} as any;