import React from 'react';

export const ChartContainer = ({ children }: any) => <div>{children}</div>;
export const ChartTooltip = ({ children }: any) => <div>{children}</div>;
export const ChartTooltipContent = () => null;
export const ChartLegend = () => null;
export const ChartLegendContent = () => null;
export const ChartStyle = () => null;

export type ChartConfig = Record<string, any>;