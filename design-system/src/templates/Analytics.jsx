import { useState } from 'react';
import { Icons as I, LocationCard, PageHeader, SegmentedControl, SummaryCard } from '../components';
import { PENS, PERIODS } from './data.js';
import { CattleByType, FeedUsage, Rainfall, useChartWidth, WeightChange } from './widgets.jsx';

export function Analytics({ ranch, cattle, go }) {
  const [period, setPeriod] = useState('Month');
  const { metrics } = PERIODS[period];
  const [row, width] = useChartWidth();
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
        <FeedUsage key={`feed ${period}`} period={period} width={width} />
        <WeightChange key={`change ${period}`} period={period} width={width} />
        <CattleByType cattle={cattle} onViewAll={() => go('Cattle')} />
      </div>
      <Rainfall key={period} period={period} />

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
