import { useLayoutEffect, useRef, useState } from 'react';
import { DonutChart, Icons as I, LineChart, LineRangeChart, LocationCard, PageHeader, SegmentedControl, StackedBarChart, SummaryCard, Widget } from '../components';
import { PENS, PERIODS } from './data.js';

const thousands = (v) => (v ? `${v / 1000}k` : '0');
const signed = (v) => `${v > 0 ? '+' : ''}${+v.toFixed(1)}`;

// The charts in the row are drawn at their card's width, a tenth smaller than in the library.
function useChartWidth() {
  const row = useRef(null);
  const [width, setWidth] = useState(300);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => setWidth((row.current.firstElementChild.clientWidth - 24) * 1.1));
    observer.observe(row.current);
    return () => observer.disconnect();
  }, []);
  return [row, width];
}

export function Analytics({ ranch, cattle, go }) {
  const [period, setPeriod] = useState('Month');
  const { metrics, feed, change, rain } = PERIODS[period];
  const [row, width] = useChartWidth();
  const labels = feed.data.map((o) => o.label);
  const types = Object.entries(Object.groupBy(cattle, (c) => c.type)).map(([type, list]) => ({ label: `${type} (${list.length})`, value: list.length })).sort((a, b) => b.value - a.value);
  const total = rain.reduce((sum, v) => sum + v, 0);
  return (
    <>
      <PageHeader title="Feedlot Analytics" titleSize="Large" description={`Feed, growth and pen use across ${ranch}.`} primaryAction="Export Report" />
      <SegmentedControl options={Object.keys(PERIODS)} selected={period} onChange={setPeriod} />
      <div className="tpl-stats is-four">
        <SummaryCard icon={I.Cattle} value={cattle.length} label="Head on feed" />
        <SummaryCard icon={I.WeightData} value={metrics.gain} label="Daily gain" />
        <SummaryCard icon={I.Ration} value={metrics.conversion} label="Feed conversion" />
        <SummaryCard icon={I.Finances} value={metrics.cost} label="Cost per lb gain" />
      </div>
      {/* the keys replay the entrance animations when the period changes */}
      <div className="tpl-charts" ref={row}>
        <StackedBarChart key={`feed ${period}`} width={width} title="Feed usage (lbs)" series={['Hay', 'Silage', 'Grain']} data={feed.data} max={feed.max} step={feed.step} format={thousands} />
        <LineRangeChart key={`change ${period}`} width={width} title="Weight change against target (lbs)" labels={labels} values={change.values} selected={change.selected} change={signed(change.values[change.selected + 1] - change.values[change.selected])} min={-8} max={12} step={4} />
        <Widget title="Cattle by Type" onViewAll={() => go('Cattle')}>
          <div className="tpl-center"><DonutChart items={types} /></div>
        </Widget>
      </div>
      <LineChart key={period} title="Rainfall" value={`${total} mm in total`} data={rain.map((value, i) => ({ label: labels[i], value }))} />

      <h2>Pen Occupancy</h2>
      <div className="tpl-quarters">
        {PENS.map(({ name, area, max }) => {
          const animals = cattle.filter((c) => c.location === name).length;
          return <LocationCard key={name} name={name} area={area} animals={`${animals} animals`} value={animals} max={max} capacity={`${max} capacity`} />;
        })}
      </div>
    </>
  );
}
