# Cattlytics component registry

The lookup reference for the Cattlytics component library. Read it before building or changing any screen.

- **Source of truth:** the [Cattlytics – Design System](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191295) page in the Cattlytics Main Figma file (file key `dGDF7YqSMsGtqLKsme3BTn`).
- **Contents:** 112 web components, 66 mobile components and 145 icons.
- **Location:** every component is on that one Figma page, under the headings Web and Mobile. Each entry names its section.
- **Frontend status:** 112 web components, 145 icons and all 66 mobile app components are implemented in React in [`design-system/`](design-system/README.md). The mobile ones are named `Mobile…` and are in `src/components/Mobile`.
- **Last checked against Figma:** 24 December 2026.

## How to use this file

1. Find the component in [Quick lookup](#quick-lookup) or search this file by its name. Former names are listed too.
2. Read its entry for variants, properties, states and dependencies.
3. Check [Frontend mapping](#frontend-mapping). If a file path is listed, import that component.
4. If the status is Figma only, open the node ID in Figma and build from that design. Then record the frontend name and path in the mapping.
5. In Figma, place an instance of the component by its node ID. The library isn't published, so instances work only inside the Cattlytics Main file.

If you can't reach Figma, say so. Don't guess the measurements or colours of a Figma-only component.

## Naming

Names follow `Category/Component/Variant`.

- **Component with variants:** named `Category/Component`. The variant gives the third level, so `Actions/Button/Primary` means `Actions/Button` with `Type=Primary`, and `Navigation/Sidebar/Collapsed` means `Navigation/Sidebar` with `State=Collapsed`.
- **Single component:** ends in `/Default`, such as `Data Display/Table/Default`.
- **Part or family member:** sits under its parent, such as `Data Display/Table/Row`. It can have variants of its own.
- **Icon:** `Icons/Name`, such as `Icons/Cattle`.
- **Mobile component:** starts with `Mobile/`, such as `Mobile/Actions/Button`. A mobile component without variants doesn't end in `/Default`.

In the Figma plugin API, text, true/false and icon property names carry a suffix, such as `Label#48931:44`. Read the exact key from `componentPropertyDefinitions`.

## Quick lookup

Use the web table unless the request is for a mobile screen or the phone app. If it's unclear which one is meant, ask.

### Web

| When asked for | Use |
|---|---|
| header, top bar, app bar | `Navigation/Header` |
| ranch switcher, ranch picker | `Navigation/Header/Ranch Switcher` |
| sidebar, side menu, navigation | `Navigation/Sidebar` |
| search, search bar | `Forms/Input/Search` |
| table, list, grid of records | `Data Display/Table/Default` |
| page title, title bar | `Navigation/Page Header` |
| pagination | `Navigation/Pagination/Default` |
| tabs | `Navigation/Tabs/Default` |
| breadcrumb | `Navigation/Breadcrumb/Default` |
| stepper, wizard steps | `Navigation/Stepper/Default` |
| button, CTA | `Actions/Button` |
| back button | `Actions/Utility Button` |
| icon button | `Actions/Icon Button` |
| link, view all | `Actions/Text Link` |
| profile menu, account menu | `Forms/Dropdown/Profile Menu` |
| filter dropdown, filter row | `Forms/Dropdown/Filter` |
| filter button | `Actions/Filter Button` |
| filter panel, drawer | `Feedback/Filter Drawer/Default` |
| card and table toggle | `Actions/View Switch` |
| sort | `Actions/Sort Control` |
| text field, input | `Forms/Input/Text` |
| select, dropdown | `Forms/Dropdown` |
| date picker, date field (no open calendar is designed) | `Forms/Input/Date` |
| status, status pill | `Data Display/Status Badge` |
| tag, label | `Data Display/Tag` |
| dashboard widget | `Data Display/Widget/Default` |
| history, activity log, timeline | `Data Display/Activity Timeline` |
| activity details, side panel | `Data Display/Activity Timeline/Details Panel` |
| history by month, accordion | `Data Display/History Accordion` |
| stat, KPI, count | `Data Display/KPI Card/Default` |
| animal card, cattle card | `Data Display/Cattle Card` |
| pasture, pen, building card | `Data Display/Location Card` |
| dialog, popup, confirmation | `Feedback/Modal` |
| notifications panel | `Feedback/Notification Panel/Default` |
| toast, snackbar, success message | `Feedback/Toast` |
| tooltip | `Feedback/Tooltip/Default` |
| empty state | `States/Empty State/Default` |
| spinner, loading | `States/Spinner/Default` |
| locked, upgrade | `States/Locked State/Default` |

### Mobile

| When asked for | Use |
|---|---|
| header, app bar | `Mobile/Navigation/Header` |
| bottom navigation, tab bar | `Mobile/Navigation/Bottom Navigation` |
| tabs | `Mobile/Navigation/Tabs` |
| stepper | `Mobile/Navigation/Stepper` |
| button | `Mobile/Actions/Button` |
| floating button, add button | `Mobile/Actions/Floating Button` |
| buttons fixed at the bottom | `Mobile/Actions/Bottom Actions` |
| text field, select, date or password | `Mobile/Forms/Input` |
| search | `Mobile/Forms/Search` |
| animal card, cattle list | `Mobile/Data Display/Animal Card` |
| pasture or location card | `Mobile/Data Display/Location Card` |
| notification | `Mobile/Data Display/Notification Item` |
| confirmation, bottom sheet | `Mobile/Feedback/Bottom Sheet` |
| empty state | `Mobile/States/Empty Card` |
| importing, loading | `Mobile/States/Importing` |

### Example

"Build this screen using the existing Cattlytics Header, Sidebar, Search, and Table components."

| Asked for | Component | React | Node | Usual setting |
|---|---|---|---|---|
| Header | `Navigation/Header` | `Header` | [48933:3219](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3219) | `State=Default`, with the page `Title` and `Description` |
| Sidebar | `Navigation/Sidebar` | `Sidebar` | [48933:3142](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3142) | `State=Expanded`, with the current page item set to `State=Active` |
| Search | `Forms/Input/Search` | `InputSearch` | [48934:3250](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3250) | `Placeholder` text |
| Table | `Data Display/Table/Default` | `Table` | [48936:3290](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3290) | Add `Navigation/Pagination/Default` below it |

The header design has no search field, so place Search in the page content.

## Frontend mapping

Figma component → frontend component → file path. Import any of them from `design-system/src/components`, which also loads the styles:

```jsx
import { Header, Sidebar, InputSearch, Table, Icons } from './design-system/src/components';
```

Adjust the path to where your file is. A new Figma component without an implementation gets a dash in both columns and the status **Figma only**.

| Figma component | Frontend component | File path | Status |
|---|---|---|---|
| `Foundations/Logo/Default` | `Logo` | `design-system/src/components/Foundations/Logo.jsx` | Implemented |
| `Navigation/Header` | `Header` | `design-system/src/components/Navigation/Header.jsx` | Implemented |
| `Navigation/Header/Button` | `Header` | `design-system/src/components/Navigation/Header.jsx` | Implemented |
| `Navigation/Header/Notification Button` | `NotificationButton` | `design-system/src/components/Navigation/Header.jsx` | Implemented |
| `Navigation/Header/Profile` | `Profile` | `design-system/src/components/Navigation/Header.jsx` | Implemented |
| `Navigation/Header/Ranch Switcher` | `RanchSwitcher` | `design-system/src/components/Navigation/RanchSwitcher.jsx` | Implemented |
| `Navigation/Header/Ranch Option` | `RanchOption` | `design-system/src/components/Navigation/RanchSwitcher.jsx` | Implemented |
| `Navigation/Sidebar` | `Sidebar` | `design-system/src/components/Navigation/Sidebar.jsx` | Implemented |
| `Navigation/Sidebar/Item` | `SidebarItem` | `design-system/src/components/Navigation/Sidebar.jsx` | Implemented |
| `Navigation/Tabs/Default` | `Tabs` | `design-system/src/components/Navigation/Tabs.jsx` | Implemented |
| `Navigation/Tabs/Item` | `TabItem` | `design-system/src/components/Navigation/Tabs.jsx` | Implemented |
| `Navigation/Pagination/Default` | `Pagination` | `design-system/src/components/Navigation/Pagination.jsx` | Implemented |
| `Navigation/Pagination/Item` | `PaginationItem` | `design-system/src/components/Navigation/Pagination.jsx` | Implemented |
| `Navigation/Stepper/Default` | `Stepper` | `design-system/src/components/Navigation/Stepper.jsx` | Implemented |
| `Navigation/Stepper/Item` | `StepperItem` | `design-system/src/components/Navigation/Stepper.jsx` | Implemented |
| `Navigation/Breadcrumb/Default` | `Breadcrumb` | `design-system/src/components/Navigation/Breadcrumb.jsx` | Implemented |
| `Navigation/Page Header` | `PageHeader` | `design-system/src/components/Navigation/PageHeader.jsx` | Implemented |
| `Navigation/Bulk Action Bar/Default` | `BulkActionBar` | `design-system/src/components/Navigation/BulkActionBar.jsx` | Implemented |
| `Actions/Button` | `Button` | `design-system/src/components/Actions/Button.jsx` | Implemented |
| `Actions/Utility Button` | `UtilityButton` | `design-system/src/components/Actions/UtilityButton.jsx` | Implemented |
| `Actions/Icon Button` | `IconButton` | `design-system/src/components/Actions/IconButton.jsx` | Implemented |
| `Actions/Filter Button` | `FilterButton` | `design-system/src/components/Actions/FilterButton.jsx` | Implemented |
| `Actions/Text Link` | `TextLink` | `design-system/src/components/Actions/TextLink.jsx` | Implemented |
| `Actions/View Switch` | `ViewSwitch` | `design-system/src/components/Actions/ViewSwitch.jsx` | Implemented |
| `Actions/Segmented Control` | `SegmentedControl` | `design-system/src/components/Actions/SegmentedControl.jsx` | Implemented |
| `Actions/Sort Control` | `SortControl` | `design-system/src/components/Actions/Sort.jsx` | Implemented |
| `Actions/Sort Order/Default` | `SortOrder` | `design-system/src/components/Actions/Sort.jsx` | Implemented |
| `Forms/Input/Text` | `InputText` | `design-system/src/components/Forms/InputText.jsx` | Implemented |
| `Forms/Input/Search` | `InputSearch` | `design-system/src/components/Forms/InputSearch.jsx` | Implemented |
| `Forms/Input/Password` | `InputPassword` | `design-system/src/components/Forms/InputPassword.jsx` | Implemented |
| `Forms/Input/Date` | `InputDate` | `design-system/src/components/Forms/InputDate.jsx` | Implemented |
| `Forms/Input/Text Area` | `InputTextArea` | `design-system/src/components/Forms/InputTextArea.jsx` | Implemented |
| `Forms/Input/Compact` | `InputCompact` | `design-system/src/components/Forms/InputCompact.jsx` | Implemented |
| `Forms/Dropdown` | `Dropdown` | `design-system/src/components/Forms/Dropdown.jsx` | Implemented |
| `Forms/Dropdown/Multi-select` | `MultiSelect` | `design-system/src/components/Forms/MultiSelect.jsx` | Implemented |
| `Forms/Dropdown/Menu` | `Menu` | `design-system/src/components/Forms/Menu.jsx` | Implemented |
| `Forms/Dropdown/Option` | `Option` | `design-system/src/components/Forms/Menu.jsx` | Implemented |
| `Forms/Dropdown/Profile Menu` | `ProfileMenu` | `design-system/src/components/Forms/ProfileMenu.jsx` | Implemented |
| `Forms/Dropdown/Menu Item` | `MenuItem` | `design-system/src/components/Forms/ProfileMenu.jsx` | Implemented |
| `Forms/Dropdown/Filter` | `FilterDropdown` | `design-system/src/components/Forms/FilterDropdown.jsx` | Implemented |
| `Forms/Dropdown/Filter Option` | `FilterOption` | `design-system/src/components/Forms/FilterDropdown.jsx` | Implemented |
| `Forms/Checkbox` | `Checkbox` | `design-system/src/components/Forms/Checkbox.jsx` | Implemented |
| `Forms/Checkbox/Field` | `CheckboxField` | `design-system/src/components/Forms/Checkbox.jsx` | Implemented |
| `Forms/Radio` | `Radio` | `design-system/src/components/Forms/Radio.jsx` | Implemented |
| `Forms/Radio/Field` | `RadioField` | `design-system/src/components/Forms/Radio.jsx` | Implemented |
| `Forms/Radio/Card` | `RadioCard` | `design-system/src/components/Forms/Radio.jsx` | Implemented |
| `Forms/Choice Pill` | `ChoicePill` | `design-system/src/components/Forms/ChoicePill.jsx` | Implemented |
| `Forms/Filter Chip` | `FilterChip` | `design-system/src/components/Forms/FilterChip.jsx` | Implemented |
| `Forms/Toggle` | `Toggle` | `design-system/src/components/Forms/Toggle.jsx` | Implemented |
| `Forms/Range Slider/Default` | `RangeSlider` | `design-system/src/components/Forms/RangeSlider.jsx` | Implemented |
| `Forms/Section Label/Default` | `SectionLabel` | `design-system/src/components/Forms/SectionLabel.jsx` | Implemented |
| `Forms/File Upload/Default` | `FileUpload` | `design-system/src/components/Forms/FileUpload.jsx` | Implemented |
| `Data Display/Table/Default` | `Table` | `design-system/src/components/DataDisplay/Table.jsx` | Implemented |
| `Data Display/Table/Row` | `TableRow` | `design-system/src/components/DataDisplay/Table.jsx` | Implemented |
| `Data Display/Table/Cell` | `TableCell` | `design-system/src/components/DataDisplay/Table.jsx` | Implemented |
| `Data Display/Table/Header Cell` | `TableHeaderCell` | `design-system/src/components/DataDisplay/Table.jsx` | Implemented |
| `Data Display/Status Badge` | `StatusBadge` | `design-system/src/components/DataDisplay/Badges.jsx` | Implemented |
| `Data Display/Tag` | `Tag` | `design-system/src/components/DataDisplay/Badges.jsx` | Implemented |
| `Data Display/Chip` | `Chip` | `design-system/src/components/DataDisplay/Badges.jsx` | Implemented |
| `Data Display/Fact Chip` | `FactChip` | `design-system/src/components/DataDisplay/Badges.jsx` | Implemented |
| `Data Display/Detail Item/Default` | `DetailItem` | `design-system/src/components/DataDisplay/DetailItem.jsx` | Implemented |
| `Data Display/Cattle Card` | `CattleCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Summary Card/Default` | `SummaryCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/KPI Card/Default` | `KpiCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Metric Tile/Default` | `MetricTile` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Tracker Tile` | `TrackerTile` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Activity Card` | `ActivityCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Latest Activity Card/Default` | `LatestActivityCard` | `design-system/src/components/DataDisplay/LatestActivityCard.jsx` | Implemented |
| `Data Display/User Card/Default` | `UserCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Location Card` | `LocationCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Inventory Card/Default` | `InventoryCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Import Status Card` | `ImportStatusCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Set-up Step Card` | `SetupStepCard` | `design-system/src/components/DataDisplay/Cards.jsx` | Implemented |
| `Data Display/Progress Bar` | `ProgressBar` | `design-system/src/components/DataDisplay/ProgressBar.jsx` | Implemented |
| `Data Display/Activity Timeline` | `ActivityTimeline` | `design-system/src/components/DataDisplay/ActivityTimeline.jsx` | Implemented |
| `Data Display/Activity Timeline/Item` | `ActivityTimelineItem` | `design-system/src/components/DataDisplay/ActivityTimeline.jsx` | Implemented |
| `Data Display/Activity Timeline/Menu` | `ActivityTimeline` | `design-system/src/components/DataDisplay/ActivityTimeline.jsx` | Implemented |
| `Data Display/Activity Timeline/Details Panel` | `ActivityDetails` | `design-system/src/components/DataDisplay/ActivityDetails.jsx` | Implemented |
| `Data Display/History Accordion` | `HistoryAccordion` | `design-system/src/components/DataDisplay/HistoryAccordion.jsx` | Implemented |
| `Data Display/History Row` | `HistoryRow` | `design-system/src/components/DataDisplay/HistoryRow.jsx` | Implemented |
| `Data Display/Timeline Item` | `HistoryAccordion` | `design-system/src/components/DataDisplay/HistoryAccordion.jsx` | Implemented |
| `Data Display/Widget/Default` | `Widget` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Widget/Calving Item` | `CalvingItem` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Widget/Pasture Alert Item` | `PastureAlertItem` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Widget/Animal Alert Item` | `AnimalAlertItem` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Widget/Task Item` | `TaskItem` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Widget/Activity Alert Item` | `ActivityAlertItem` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Widget/Worker Item` | `WorkerItem` | `design-system/src/components/DataDisplay/Widget.jsx` | Implemented |
| `Data Display/Chart/Bar` | `BarChart` | `design-system/src/components/DataDisplay/BarChart.jsx` | Implemented |
| `Data Display/Chart/Line` | `LineChart` | `design-system/src/components/DataDisplay/LineChart.jsx` | Implemented |
| `Data Display/Chart/Donut` | `DonutChart` | `design-system/src/components/DataDisplay/DonutChart.jsx` | Implemented |
| `Data Display/Chart/Line Range` | `LineRangeChart` | `design-system/src/components/DataDisplay/LineRangeChart.jsx` | Implemented |
| `Data Display/Chart/Area` | `AreaChart` | `design-system/src/components/DataDisplay/AreaChart.jsx` | Implemented |
| `Data Display/Chart/Stacked Bar` | `StackedBarChart` | `design-system/src/components/DataDisplay/StackedBarChart.jsx` | Implemented |
| `Data Display/Calendar/Day` | `CalendarDay` | `design-system/src/components/DataDisplay/Calendar.jsx` | Implemented |
| `Data Display/Calendar/Event` | `CalendarEvent` | `design-system/src/components/DataDisplay/Calendar.jsx` | Implemented |
| `Data Display/Chat/Bubble` | `ChatBubble` | `design-system/src/components/DataDisplay/Chat.jsx` | Implemented |
| `Data Display/Chat/Input` | `ChatInput` | `design-system/src/components/DataDisplay/Chat.jsx` | Implemented |
| `Feedback/Modal` | `Modal` | `design-system/src/components/Feedback/Modal.jsx` | Implemented |
| `Feedback/Modal/Add Ranch` | `AddRanch` | `design-system/src/components/Feedback/AddRanch.jsx` | Implemented |
| `Feedback/Backdrop/Default` | `Backdrop` | `design-system/src/components/Feedback/Backdrop.jsx` | Implemented |
| `Feedback/Filter Drawer/Default` | `FilterDrawer` | `design-system/src/components/Feedback/FilterDrawer.jsx` | Implemented |
| `Feedback/Notification Panel/Default` | `NotificationPanel` | `design-system/src/components/Feedback/NotificationPanel.jsx` | Implemented |
| `Feedback/Notification Panel/Item` | `NotificationItem` | `design-system/src/components/Feedback/NotificationPanel.jsx` | Implemented |
| `Feedback/Inline Alert/Default` | `InlineAlert` | `design-system/src/components/Feedback/InlineAlert.jsx` | Implemented |
| `Feedback/Toast` | `Toast` | `design-system/src/components/Feedback/Toast.jsx` | Implemented |
| `Feedback/Tooltip/Default` | `Tooltip` | `design-system/src/components/Feedback/Tooltip.jsx` | Implemented |
| `Feedback/Trial Banner/Default` | `TrialBanner` | `design-system/src/components/Feedback/TrialBanner.jsx` | Implemented |
| `Feedback/Recommendation Popover/Default` | `RecommendationPopover` | `design-system/src/components/Feedback/RecommendationPopover.jsx` | Implemented |
| `States/Spinner/Default` | `Spinner` | `design-system/src/components/States/Spinner.jsx` | Implemented |
| `States/Empty State/Default` | `EmptyState` | `design-system/src/components/States/EmptyState.jsx` | Implemented |
| `States/Locked State/Default` | `LockedState` | `design-system/src/components/States/LockedState.jsx` | Implemented |
| `Mobile/Navigation/Status Bar` | `MobileStatusBar` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Home Indicator` | `MobileHomeIndicator` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Header` | `MobileHeader` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Tabs` | `MobileTabs` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Tabs/Item` | `MobileTabItem` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Bottom Navigation` | `MobileBottomNavigation` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Bottom Navigation/Item` | `MobileBottomNavigationItem` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Icons/Cow Filled` | `MobileCowFilled` | `design-system/src/components/Mobile/icons.jsx` | Implemented |
| `Mobile/Navigation/Menu Item` | `MobileMenuItem` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Section Pill` | `MobileSectionPill` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Period Pill` | `MobilePeriodPill` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Stepper/Item` | `MobileStepperItem` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Navigation/Stepper` | `MobileStepper` | `design-system/src/components/Mobile/Navigation.jsx` | Implemented |
| `Mobile/Actions/Button` | `MobileButton` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Sync Button` | `MobileSyncButton` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Floating Button` | `MobileFloatingButton` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Text Link` | `MobileTextLink` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Social Button` | `MobileSocialButton` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Assistant Button` | `MobileAssistantButton` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Bottom Actions` | `MobileBottomActions` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Actions/Selection Bar` | `MobileSelectionBar` | `design-system/src/components/Mobile/Actions.jsx` | Implemented |
| `Mobile/Forms/Input` | `MobileInput` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/Text Area` | `MobileTextArea` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/Search` | `MobileSearch` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/Radio Card` | `MobileRadioCard` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/Selection Check` | `MobileSelectionCheck` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/Toggle Row` | `MobileToggleRow` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/File Upload` | `MobileFileUpload` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Forms/Weight Row` | `MobileWeightRow` | `design-system/src/components/Mobile/Forms.jsx` | Implemented |
| `Mobile/Data Display/Info Chip` | `MobileInfoChip` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Status Chip` | `MobileStatusChip` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Ear Tag` | `MobileEarTag` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Count Chip` | `MobileCountChip` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Section Header` | `MobileSectionHeader` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Animal Card` | `MobileAnimalCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Location Card` | `MobileLocationCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Group Card` | `MobileGroupCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Plan Card` | `MobilePlanCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Finance Card` | `MobileFinanceCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/List Row` | `MobileListRow` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Action Card` | `MobileActionCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Tracker Tile` | `MobileTrackerTile` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Stat Card` | `MobileStatCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Task Count` | `MobileTaskCount` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Due Counts` | `MobileDueCounts` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Activity Card` | `MobileActivityCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/History Entry` | `MobileHistoryEntry` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/History Month` | `MobileHistoryMonth` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Notification Item` | `MobileNotificationItem` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Detail Card` | `MobileDetailCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Finance Summary` | `MobileFinanceSummary` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Calving Record` | `MobileCalvingRecord` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Detail Row` | `MobileDetailRow` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Summary Line` | `MobileSummaryLine` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Current Plan` | `MobileCurrentPlan` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Subscription Card` | `MobileSubscriptionCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Set-up Step Card` | `MobileSetupStepCard` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Calendar Day` | `MobileCalendarDay` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Data Display/Calendar Event` | `MobileCalendarEvent` | `design-system/src/components/Mobile/DataDisplay.jsx` | Implemented |
| `Mobile/Feedback/Bottom Sheet` | `MobileBottomSheet` | `design-system/src/components/Mobile/Feedback.jsx` | Implemented |
| `Mobile/Feedback/Assistant Popover` | `MobileAssistantPopover` | `design-system/src/components/Mobile/Feedback.jsx` | Implemented |
| `Mobile/Feedback/Alert Banner` | `MobileAlertBanner` | `design-system/src/components/Mobile/Feedback.jsx` | Implemented |
| `Mobile/Feedback/Reader Banner` | `MobileReaderBanner` | `design-system/src/components/Mobile/Feedback.jsx` | Implemented |
| `Mobile/Feedback/Device Banner` | `MobileDeviceBanner` | `design-system/src/components/Mobile/Feedback.jsx` | Implemented |
| `Mobile/States/Empty Card` | `MobileEmptyCard` | `design-system/src/components/Mobile/States.jsx` | Implemented |
| `Mobile/States/Importing` | `MobileImporting` | `design-system/src/components/Mobile/States.jsx` | Implemented |

145 icons are in `design-system/src/components/Icons/index.jsx`. Use the name without `Icons/` and without spaces, such as `Icons.AddStructure` for `Icons/Add Structure`.

## Components

### Foundations

#### Foundations/Logo/Default

**Purpose and usage:** Cattlytics logo as used in the global header.

- **Category:** Foundations
- **Figma section:** Web, A. Foundations
- **Figma node:** [48926:191963](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191963), formerly `Foundations / Logo`
- **React:** `Logo` in `design-system/src/components/Foundations/Logo.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

### Navigation

#### Navigation/Header

**Purpose and usage:** Page title and description on the left. Icons, page buttons and profile on the right. Notifications open pairs with Feedback/Notification Panel/Default.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3219](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3219), formerly `Navigation / Header`
- **React:** `Header` in `design-system/src/components/Navigation/Header.jsx`
- **Variants:** `State` = Default, Notifications open
- **Properties:**
  - `Title` (text), default `Manage Cattle`
  - `Description` (text), default `View details by clicking Ear Tag. Add animals or use Bulk Import.`
  - `Show icons` (true/false), default `true`
  - `Show buttons` (true/false), default `true`
- **States:** Default, Notifications open (`State`)
- **Note:** in React, the page buttons come from `actions` and are hidden when there are none. The icons always show.
- **Dependencies:** `Icons/Phone`, `Icons/Video`, `Icons/Help Outline`, `Navigation/Header/Notification Button`, `Icons/Bell`, `Icons/Bell Filled`, `Navigation/Header/Button`, `Icons/Download`, `Icons/Plus`, `Navigation/Header/Profile`, `Icons/Down Chevron`

#### Navigation/Header/Button

**Purpose and usage:** Small page button in the header.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [49064:4366](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49064-4366)
- **React:** `Header` in `design-system/src/components/Navigation/Header.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Add Animal`
  - `Icon` (icon or component swap), default `Icons/Plus`
  - `Show icon` (true/false), default `true`
- **States:** default only
- **Note:** in React, `Header` draws these buttons from its `actions`. There is no separate component to import.
- **Dependencies:** `Icons/Plus`

#### Navigation/Header/Notification Button

**Purpose and usage:** Bell in the header. Open uses the filled bell.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3160](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3160), formerly `Navigation / Notification Button`
- **React:** `NotificationButton` in `design-system/src/components/Navigation/Header.jsx`
- **Variants:** `State` = Default, Unread, Open
- **Properties:**
  - `Count` (text), default `2`
  - `Show count` (true/false), default `false`
- **States:** Default, Unread, Open (`State`)
- **Note:** the React version has no `Show count` option. It shows a dot when there are unread notifications.
- **Dependencies:** `Icons/Bell`, `Icons/Bell Filled`

#### Navigation/Header/Profile

**Purpose and usage:** Signed-in user in the header. Opens Forms/Dropdown/Profile Menu.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3165](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3165), formerly `Navigation / Profile`
- **React:** `Profile` in `design-system/src/components/Navigation/Header.jsx`
- **Variants:** none
- **Properties:**
  - `Initials` (text), default `AJ`
  - `Name` (text), default `Alex Johnson`
  - `Show name` (true/false), default `false`
- **States:** default only
- **Note:** the React `Profile` has no `Show name` option. It shows the initials, and the name appears on hover.
- **Dependencies:** `Icons/Down Chevron`

#### Navigation/Header/Ranch Switcher

**Purpose and usage:** Ranch picker for the header, before the notification button. Pairs with a Soft icon button that opens Feedback/Modal/Add Ranch.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [49016:3928](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49016-3928)
- **React:** `RanchSwitcher` in `design-system/src/components/Navigation/RanchSwitcher.jsx`
- **Variants:** `State` = Default, Open
- **Properties:**
  - `Ranch` (text), default `Texas Farm`
- **States:** Default, Open (`State`)
- **Dependencies:** `Navigation/Header/Ranch Option`, `Icons/Ranch Management`, `Icons/Caret Small`, `Icons/Tick`

#### Navigation/Header/Ranch Option

**Purpose and usage:** Row in the ranch list, with the ranch name and its organization.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [49016:3897](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49016-3897)
- **React:** `RanchOption` in `design-system/src/components/Navigation/RanchSwitcher.jsx`
- **Variants:** `State` = Default, Highlighted, Selected
- **Properties:**
  - `Name` (text), default `Texas Farm`
  - `Organization` (text), default `cattle.example.com`
- **States:** Default, Highlighted, Selected (`State`)
- **Dependencies:** `Icons/Tick`

#### Navigation/Sidebar

**Purpose and usage:** Main menu with the logo on top and 27 entries, expanded and collapsed.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3142](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3142), formerly `Navigation / Sidebar`
- **React:** `Sidebar` in `design-system/src/components/Navigation/Sidebar.jsx`
- **Variants:** `State` = Expanded, Collapsed
- **Properties:** none
- **States:** Expanded, Collapsed (`State`)
- **Dependencies:** `Foundations/Logo/Default`, `Navigation/Sidebar/Item`, `Icons/Dashboard`, `Icons/Scheduler`, `Icons/Purchase Order`, `Icons/Lots`, `Icons/Cattle`, `Icons/Locations`, `Icons/Activities`, `Icons/Inventory`, `Icons/Protocols`, `Icons/Ration`, `Icons/Feed Plan`, `Icons/Feed Call`, `Icons/Media Library`, `Icons/Ingestion Monitoring`, `Icons/Scales`, `Icons/Feeding Data`, `Icons/Weight Data`, `Icons/Shipping`, `Icons/Groups`, `Icons/Analytics`, `Icons/Cattle Counting`, `Icons/Reports`, `Icons/Finances`, `Icons/Users`, `Icons/Barn`, `Icons/Menus Planner`, `Icons/Dropdown Configuration`, `Icons/Collapse`

#### Navigation/Sidebar/Item

**Purpose and usage:** Side menu entry with an icon and label. Long labels are cut with an ellipsis. Only default and active are designed.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:2869](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-2869), formerly `Navigation / Navigation Item`
- **React:** `SidebarItem` in `design-system/src/components/Navigation/Sidebar.jsx`
- **Variants:** `Layout` = Expanded, Collapsed; `State` = Default, Active
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Dashboard`
  - `Label` (text), default `Dashboard`
- **States:** Default, Active (`State`). Not designed: hover, disabled, nested
- **Dependencies:** `Icons/Dashboard`

#### Navigation/Tabs/Default

**Purpose and usage:** Tab row built from Tab instances.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3237](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3237), formerly `Navigation / Tabs`
- **React:** `Tabs` in `design-system/src/components/Navigation/Tabs.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Navigation/Tabs/Item`

#### Navigation/Tabs/Item

**Purpose and usage:** Single tab with an optional New badge.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3232](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3232), formerly `Navigation / Tab`
- **React:** `TabItem` in `design-system/src/components/Navigation/Tabs.jsx`
- **Variants:** `State` = Default, Selected
- **Properties:**
  - `Label` (text), default `Tab label`
  - `Show badge` (true/false), default `false`
  - `Badge` (text), default `New`
- **States:** Default, Selected (`State`)
- **Dependencies:** none

#### Navigation/Pagination/Default

**Purpose and usage:** Full pagination row.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3272](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3272), formerly `Navigation / Pagination`
- **React:** `Pagination` in `design-system/src/components/Navigation/Pagination.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Icons/Left Caret`, `Navigation/Pagination/Item`, `Icons/Right Caret`

#### Navigation/Pagination/Item

**Purpose and usage:** Page number, current page and ellipsis.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3267](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3267), formerly `Navigation / Pagination Item`
- **React:** `PaginationItem` in `design-system/src/components/Navigation/Pagination.jsx`
- **Variants:** `State` = Default, Current, Ellipsis
- **Properties:**
  - `Label` (text), default `1`
- **States:** Default, Current, Ellipsis (`State`)
- **Dependencies:** none

#### Navigation/Stepper/Default

**Purpose and usage:** Steps joined by a dotted connector.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3401](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3401), formerly `Navigation / Stepper`
- **React:** `Stepper` in `design-system/src/components/Navigation/Stepper.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Navigation/Stepper/Item`

#### Navigation/Stepper/Item

**Purpose and usage:** One step of the import and set-up stepper.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3396](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3396), formerly `Navigation / Step`
- **React:** `StepperItem` in `design-system/src/components/Navigation/Stepper.jsx`
- **Variants:** `State` = Active, Upcoming
- **Properties:**
  - `Label` (text), default `Step label`
- **States:** Active, Upcoming (`State`)
- **Dependencies:** none

#### Navigation/Breadcrumb/Default

**Purpose and usage:** Shows the parent page and the current page.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3299](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3299), formerly `Navigation / Breadcrumb`
- **React:** `Breadcrumb` in `design-system/src/components/Navigation/Breadcrumb.jsx`
- **Variants:** none
- **Properties:**
  - `Parent` (text), default `Manage Cattle`
  - `Current` (text), default `Add Animal`
- **States:** default only
- **Dependencies:** none

#### Navigation/Page Header

**Purpose and usage:** Title bar at the top of a page, with optional back icon, description and actions.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3358](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3358), formerly `Navigation / Page Header`
- **React:** `PageHeader` in `design-system/src/components/Navigation/PageHeader.jsx`
- **Variants:** `Title` = Standard, Large
- **Properties:**
  - `Show back` (true/false), default `false`
  - `Title` (text), default `Page title`
  - `Description` (text), default `Short description of the page`
  - `Show description` (true/false), default `true`
  - `Show actions` (true/false), default `true`
- **States:** default only
- **Dependencies:** `Icons/Back`, `Actions/Button`

#### Navigation/Bulk Action Bar/Default

**Purpose and usage:** Sticky bar shown when rows are selected.

- **Category:** Navigation
- **Figma section:** Web, B. Navigation
- **Figma node:** [48933:3363](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48933-3363), formerly `Navigation / Bulk Action Bar`
- **React:** `BulkActionBar` in `design-system/src/components/Navigation/BulkActionBar.jsx`
- **Variants:** none
- **Properties:**
  - `Count label` (text), default `Cattle selected: 04`
  - `Action label` (text), default `Select Activity`
  - `Action icon` (icon or component swap), default `Icons/Activities`
- **States:** default only
- **Dependencies:** `Icons/Activities`

### Actions

#### Actions/Button

**Purpose and usage:** Main action button. Large is 48px, Medium 40px and Small 32px high. Unavailable is the plan-locked style.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:2889](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-2889), formerly `Buttons / Button`
- **React:** `Button` in `design-system/src/components/Actions/Button.jsx`
- **Variants:** `Type` = Primary, Secondary, Tertiary, Destructive; `Size` = Large, Medium, Small; `State` = Default, Pressed, Disabled, Unavailable
- **Only these combinations exist:**
  - Primary: Large (Default, Pressed, Disabled, Unavailable), Medium (Default), Small (Default)
  - Secondary: Large (Default, Pressed, Disabled), Medium (Default), Small (Default)
  - Tertiary: Large (Default), Medium (Default)
  - Destructive: Medium (Default)
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Plus`
  - `Show icon` (true/false), default `false`
  - `Label` (text), default `Button`
- **States:** Default, Pressed, Disabled, Unavailable (`State`). Not designed: hover, loading; disabled for Medium and Small
- **Dependencies:** `Icons/Plus`

#### Actions/Utility Button

**Purpose and usage:** Compact back and utility button with the only hover state defined in the file.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:2902](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-2902), formerly `Buttons / Small Button`
- **React:** `UtilityButton` in `design-system/src/components/Actions/UtilityButton.jsx`
- **Variants:** `State` = Default, Hover
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Back`
  - `Show icon` (true/false), default `true`
  - `Label` (text), default `Back`
- **States:** Default, Hover (`State`)
- **Dependencies:** `Icons/Back`

#### Actions/Icon Button

**Purpose and usage:** Icon-only actions. Use the Icon property to swap the glyph. The second row shows the icons used in the product.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:2942](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-2942), formerly `Buttons / Icon Button`
- **React:** `IconButton` in `design-system/src/components/Actions/IconButton.jsx`
- **Variants:** `Type` = Outline, Filled, Tint, Square, Dark, Plain, Plain Destructive, Soft
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Edit`
- **States:** default only
- **Dependencies:** `Icons/Edit`

#### Actions/Filter Button

**Purpose and usage:** Opens the filter drawer. The green dot shows that filters are applied.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:3024](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-3024), formerly `Buttons / Filter Button`
- **React:** `FilterButton` in `design-system/src/components/Actions/FilterButton.jsx`
- **Variants:** `State` = Default, Applied
- **Properties:** none
- **States:** Default, Applied (`State`)
- **Dependencies:** `Icons/Filter`, `Icons/Filter Applied`

#### Actions/Text Link

**Purpose and usage:** Inline text actions such as View all, Unlock, Add Row and Forgot Password.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:3037](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-3037), formerly `Buttons / Text Link`
- **React:** `TextLink` in `design-system/src/components/Actions/TextLink.jsx`
- **Variants:** `Type` = Primary, Neutral; `Underline` = Yes, No
- **Properties:**
  - `Label` (text), default `Text link`
- **States:** default only
- **Dependencies:** none

#### Actions/View Switch

**Purpose and usage:** Switches a list between card view (left) and list view (right).

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:3056](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-3056), formerly `Buttons / View Switch`
- **React:** `ViewSwitch` in `design-system/src/components/Actions/ViewSwitch.jsx`
- **Variants:** `Selected` = Left, Right
- **Properties:** none
- **States:** Left, Right (`Selected`)
- **Dependencies:** `Icons/Grid View`, `Icons/List`

#### Actions/Segmented Control

**Purpose and usage:** Day, week and month switch in the calendar.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:3082](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-3082), formerly `Buttons / Segmented Control`
- **React:** `SegmentedControl` in `design-system/src/components/Actions/SegmentedControl.jsx`
- **Variants:** `Selected` = Day, Week, Month
- **Properties:** none
- **States:** Day, Week, Month (`Selected`)
- **Dependencies:** none

#### Actions/Sort Control

**Purpose and usage:** Sort field button. Selected shows the active sort.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:3097](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-3097), formerly `Buttons / Sort Control`
- **React:** `SortControl` in `design-system/src/components/Actions/Sort.jsx`
- **Variants:** `State` = Default, Selected
- **Properties:**
  - `Label` (text), default `Eartag`
- **States:** Default, Selected (`State`)
- **Dependencies:** `Icons/Sort`

#### Actions/Sort Order/Default

**Purpose and usage:** Toggles alphabetical order.

- **Category:** Actions
- **Figma section:** Web, C. Buttons and Actions
- **Figma node:** [48931:3102](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-3102), formerly `Buttons / Sort Order`
- **React:** `SortOrder` in `design-system/src/components/Actions/Sort.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `A-Z`
- **States:** default only
- **Dependencies:** `Icons/Sort Ascending`

### Forms

#### Forms/Input/Text

**Purpose and usage:** Outlined field with a label on its top border. Turn on Show unit for weights and other measures.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3108](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3108), formerly `Forms / Text Input`
- **React:** `InputText` in `design-system/src/components/Forms/InputText.jsx`
- **Variants:** `State` = Default, Filled, Focused, Error, Disabled
- **Properties:**
  - `Value` (text), default `Value`
  - `Unit` (text), default `kgs`
  - `Show unit` (true/false), default `false`
  - `Helper text` (text), default `Helper text`
  - `Show helper` (true/false), default `false`
  - `Show label` (true/false), default `true`
  - `Label` (text), default `Field label`
  - `Required` (true/false), default `false`
  - `Placeholder` (text), default `Placeholder`
  - `Error message` (text), default `Error message`
- **States:** Default, Filled, Focused, Error, Disabled (`State`)
- **Dependencies:** none

#### Forms/Input/Search

**Purpose and usage:** Search field. An expanded search view is not designed in the file.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3250](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3250), formerly `Forms / Search`
- **React:** `InputSearch` in `design-system/src/components/Forms/InputSearch.jsx`
- **Variants:** none
- **Properties:**
  - `Placeholder` (text), default `Search`
- **States:** default only. Not designed: focused, expanded, results
- **Dependencies:** `Icons/Search`

#### Forms/Input/Password

**Purpose and usage:** Hidden or visible password.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3217](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3217), formerly `Forms / Password Input`
- **React:** `InputPassword` in `design-system/src/components/Forms/InputPassword.jsx`
- **Variants:** `Password` = Hidden, Visible
- **Properties:**
  - `Helper text` (text), default `Helper text`
  - `Show helper` (true/false), default `false`
  - `Show label` (true/false), default `true`
  - `Label` (text), default `Password`
  - `Required` (true/false), default `false`
- **States:** Hidden, Visible (`Password`)
- **Dependencies:** `Icons/Eye Closed`, `Icons/Eye Open`

#### Forms/Input/Date

**Purpose and usage:** Single date and date range.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3194](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3194), formerly `Forms / Date Field`
- **React:** `InputDate` in `design-system/src/components/Forms/InputDate.jsx`
- **Variants:** `Type` = Single, Range
- **Properties:**
  - `Value` (text), default `12/08/2024`
  - `Helper text` (text), default `Helper text`
  - `Show helper` (true/false), default `false`
  - `Show label` (true/false), default `true`
  - `Required` (true/false), default `false`
  - `Start` (text), default `Start date`
  - `End` (text), default `End Date`
- **States:** default only
- **Dependencies:** `Icons/Scheduler`, `Icons/Back`

#### Forms/Input/Text Area

**Purpose and usage:** Multi-line note.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3236](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3236), formerly `Forms / Text Area`
- **React:** `InputTextArea` in `design-system/src/components/Forms/InputTextArea.jsx`
- **Variants:** `State` = Default, Filled
- **Properties:**
  - `Value` (text), default `Note text`
  - `Helper text` (text), default `Helper text`
  - `Show helper` (true/false), default `false`
  - `Show label` (true/false), default `true`
  - `Label` (text), default `Notes`
  - `Required` (true/false), default `false`
  - `Placeholder` (text), default `Add a note`
- **States:** Default, Filled (`State`)
- **Dependencies:** none

#### Forms/Input/Compact

**Purpose and usage:** 40px input used inside tables and drawers.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3245](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3245), formerly `Forms / Compact Input`
- **React:** `InputCompact` in `design-system/src/components/Forms/InputCompact.jsx`
- **Variants:** `State` = Default, Filled
- **Properties:**
  - `Value` (text), default `Value`
  - `Placeholder` (text), default `Placeholder`
- **States:** Default, Filled (`State`)
- **Dependencies:** none

#### Forms/Dropdown

**Purpose and usage:** Select field. Pairs with Forms/Dropdown/Menu.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3149](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3149), formerly `Forms / Dropdown`
- **React:** `Dropdown` in `design-system/src/components/Forms/Dropdown.jsx`
- **Variants:** `State` = Default, Filled, Error, Disabled
- **Properties:**
  - `Value` (text), default `Selected value`
  - `Helper text` (text), default `Helper text`
  - `Show helper` (true/false), default `false`
  - `Show label` (true/false), default `true`
  - `Label` (text), default `Field label`
  - `Required` (true/false), default `false`
  - `Placeholder` (text), default `Select`
  - `Error message` (text), default `Error message`
- **States:** Default, Filled, Error, Disabled (`State`)
- **Dependencies:** `Icons/Down Chevron`

#### Forms/Dropdown/Multi-select

**Purpose and usage:** Dropdown holding several values. Extra values collapse to a count.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3154](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3154), formerly `Forms / Multi-select`
- **React:** `MultiSelect` in `design-system/src/components/Forms/MultiSelect.jsx`
- **Variants:** none
- **Properties:**
  - `More count` (text), default `+3 more`
  - `Helper text` (text), default `Helper text`
  - `Show helper` (true/false), default `false`
  - `Show label` (true/false), default `true`
  - `Label` (text), default `Field label`
  - `Required` (true/false), default `false`
- **States:** default only
- **Dependencies:** `Icons/Down Chevron`

#### Forms/Dropdown/Menu

**Purpose and usage:** Open list for Dropdown and Multi-select.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3414](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3414), formerly `Forms / Dropdown Menu`
- **React:** `Menu` in `design-system/src/components/Forms/Menu.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Forms/Dropdown/Option`

#### Forms/Dropdown/Option

**Purpose and usage:** Row in a dropdown menu, with an optional checkbox.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3409](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3409), formerly `Forms / Dropdown Option`
- **React:** `Option` in `design-system/src/components/Forms/Menu.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:**
  - `Show checkbox` (true/false), default `false`
  - `Label` (text), default `Option`
- **States:** No, Yes (`Selected`)
- **Dependencies:** `Forms/Checkbox`

#### Forms/Dropdown/Profile Menu

**Purpose and usage:** Menu for the signed-in user. Opens from Navigation/Header/Profile.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [49012:3866](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49012-3866)
- **React:** `ProfileMenu` in `design-system/src/components/Forms/ProfileMenu.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Forms/Dropdown/Menu Item`, `Icons/User`, `Icons/Home`, `Icons/Credit Card`, `Icons/Settings`, `Icons/Contact Us`, `Icons/Logout`

#### Forms/Dropdown/Menu Item

**Purpose and usage:** Row in a menu, with an icon and a label. Danger is for actions such as signing out.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [49012:3861](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49012-3861)
- **React:** `MenuItem` in `design-system/src/components/Forms/ProfileMenu.jsx`
- **Variants:** `Type` = Default, Danger; `State` = Default, Highlighted
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/User`
  - `Label` (text), default `Menu item`
- **States:** Default, Highlighted (`State`)
- **Dependencies:** `Icons/User`

#### Forms/Dropdown/Filter

**Purpose and usage:** Compact dropdown for filter rows above a list, such as location, group or status. Open includes the list of options.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48976:3907](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48976-3907)
- **React:** `FilterDropdown` in `design-system/src/components/Forms/FilterDropdown.jsx`
- **Variants:** `State` = Default, Open, Filled
- **Properties:**
  - `Placeholder` (text), default `Select location`
  - `Value` (text), default `Demo Pasture`
- **States:** Default, Open, Filled (`State`)
- **Dependencies:** `Forms/Dropdown/Filter Option`

#### Forms/Dropdown/Filter Option

**Purpose and usage:** Row in the open list of a filter dropdown.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48976:3881](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48976-3881)
- **React:** `FilterOption` in `design-system/src/components/Forms/FilterDropdown.jsx`
- **Variants:** `State` = Default, Highlighted
- **Properties:**
  - `Label` (text), default `Option`
- **States:** Default, Highlighted (`State`)
- **Dependencies:** none

#### Forms/Checkbox

**Purpose and usage:** Square for forms and tables, round for selecting cattle cards.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3267](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3267), formerly `Forms / Checkbox`
- **React:** `Checkbox` in `design-system/src/components/Forms/Checkbox.jsx`
- **Variants:** `Shape` = Square, Round; `Checked` = No, Yes
- **Properties:** none
- **States:** No, Yes (`Checked`). Not designed: disabled, error
- **Dependencies:** `Icons/Tick`

#### Forms/Checkbox/Field

**Purpose and usage:** Checkbox with its label.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3288](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3288), formerly `Forms / Checkbox Field`
- **React:** `CheckboxField` in `design-system/src/components/Forms/Checkbox.jsx`
- **Variants:** `Checked` = No, Yes
- **Properties:**
  - `Label` (text), default `Checkbox label`
- **States:** No, Yes (`Checked`)
- **Dependencies:** `Forms/Checkbox`, `Icons/Tick`

#### Forms/Radio

**Purpose and usage:** Radio control.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3275](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3275), formerly `Forms / Radio`
- **React:** `Radio` in `design-system/src/components/Forms/Radio.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:** none
- **States:** No, Yes (`Selected`). Not designed: disabled, error
- **Dependencies:** none

#### Forms/Radio/Field

**Purpose and usage:** Radio with a title and optional description.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3304](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3304), formerly `Forms / Radio Field`
- **React:** `RadioField` in `design-system/src/components/Forms/Radio.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:**
  - `Title` (text), default `Option title`
  - `Description` (text), default `Option description`
  - `Show description` (true/false), default `true`
- **States:** No, Yes (`Selected`)
- **Dependencies:** `Forms/Radio`

#### Forms/Radio/Card

**Purpose and usage:** Radio for a single choice between options, such as a removal reason.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3316](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3316), formerly `Forms / Radio Card`
- **React:** `RadioCard` in `design-system/src/components/Forms/Radio.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:**
  - `Label` (text), default `Option title`
- **States:** No, Yes (`Selected`)
- **Dependencies:** `Forms/Radio`

#### Forms/Choice Pill

**Purpose and usage:** Pill with a tick when selected. For short lists of options.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3336](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3336), formerly `Forms / Choice Pill`
- **React:** `ChoicePill` in `design-system/src/components/Forms/ChoicePill.jsx`
- **Variants:** `State` = Default, Selected, Disabled
- **Properties:**
  - `Label` (text), default `Option`
- **States:** Default, Selected, Disabled (`State`)
- **Dependencies:** `Icons/Tick`

#### Forms/Filter Chip

**Purpose and usage:** Quick filter above a list.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3345](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3345), formerly `Forms / Filter Chip`
- **React:** `FilterChip` in `design-system/src/components/Forms/FilterChip.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:**
  - `Label` (text), default `Filter`
- **States:** No, Yes (`Selected`)
- **Dependencies:** none

#### Forms/Toggle

**Purpose and usage:** On and off switch.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3354](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3354), formerly `Forms / Toggle`
- **React:** `Toggle` in `design-system/src/components/Forms/Toggle.jsx`
- **Variants:** `On` = No, Yes
- **Properties:** none
- **States:** No, Yes (`On`). Not designed: disabled, error
- **Dependencies:** none

#### Forms/Range Slider/Default

**Purpose and usage:** Range filter with two handles.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3359](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3359), formerly `Forms / Range Slider`
- **React:** `RangeSlider` in `design-system/src/components/Forms/RangeSlider.jsx`
- **Variants:** none
- **Properties:**
  - `From` (text), default `20`
  - `To` (text), default `66`
  - `Min` (text), default `0`
  - `Max` (text), default `100`
- **States:** default only
- **Dependencies:** none

#### Forms/Section Label/Default

**Purpose and usage:** Label above a group of options.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3374](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3374), formerly `Forms / Section Label`
- **React:** `SectionLabel` in `design-system/src/components/Forms/SectionLabel.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Section label`
  - `Required` (true/false), default `true`
- **States:** default only
- **Dependencies:** none

#### Forms/File Upload/Default

**Purpose and usage:** Drop area for imports.

- **Category:** Forms
- **Figma section:** Web, D. Form Elements
- **Figma node:** [48934:3382](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48934-3382), formerly `Forms / File Upload`
- **React:** `FileUpload` in `design-system/src/components/Forms/FileUpload.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Drag and drop your file here`
  - `Supported files` (text), default `Files Supported: XLSX, CSV`
- **States:** default only
- **Dependencies:** `Actions/Button`, `Icons/Media Library`

### Data Display

#### Data Display/Table/Default

**Purpose and usage:** List table with header and rows. Pair with Navigation/Pagination/Default.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3290](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3290), formerly `Data Display / Table`
- **React:** `Table` in `design-system/src/components/DataDisplay/Table.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Data Display/Table/Cell`, `Forms/Checkbox`, `Data Display/Table/Header Cell`, `Data Display/Table/Row`, `Icons/Tag Filled`, `Icons/Right Caret`

#### Data Display/Table/Row

**Purpose and usage:** Row built from Table Cell instances. Alternate rows are tinted.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3285](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3285), formerly `Data Display / Table Row`
- **React:** `TableRow` in `design-system/src/components/DataDisplay/Table.jsx`
- **Variants:** `Style` = Default, Alternate
- **Properties:** none
- **States:** default only
- **Dependencies:** `Data Display/Table/Cell`, `Forms/Checkbox`, `Icons/Tag Filled`, `Icons/Right Caret`

#### Data Display/Table/Cell

**Purpose and usage:** Cell types used in cattle, activity and finance tables. Cells stretch with the column.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3214](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3214), formerly `Data Display / Table Cell`
- **React:** `TableCell` in `design-system/src/components/DataDisplay/Table.jsx`
- **Variants:** `Type` = Text, Checkbox, Tag, Status, Action
- **Properties:**
  - `Value` (text), default `Value`
  - `Detail` (text), default `Pregnant`
- **States:** default only
- **Dependencies:** `Forms/Checkbox`, `Icons/Tag Filled`, `Icons/Right Caret`

#### Data Display/Table/Header Cell

**Purpose and usage:** Column title.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3219](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3219), formerly `Data Display / Table Header Cell`
- **React:** `TableHeaderCell` in `design-system/src/components/DataDisplay/Table.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Column`
  - `Show sort` (true/false), default `false`
- **States:** default only
- **Dependencies:** `Icons/Sort`

#### Data Display/Status Badge

**Purpose and usage:** Coloured dot with a label. Show detail adds the second value after the divider.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3138](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3138), formerly `Data Display / Status Badge`
- **React:** `StatusBadge` in `design-system/src/components/DataDisplay/Badges.jsx`
- **Variants:** `Status` = Active, Sold, Dead, To Do, In Progress, Completed, Overdue, Reminder
- **Properties:**
  - `Show detail` (true/false), default `false`
  - `Detail` (text), default `Detail`
- **States:** Active, Sold, Dead, To Do, In Progress, Completed, Overdue, Reminder (`Status`)
- **Dependencies:** none

#### Data Display/Tag

**Purpose and usage:** Labels for progress, completeness, priority, trend, category and counts.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3171](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3171), formerly `Data Display / Tag`
- **React:** `Tag` in `design-system/src/components/DataDisplay/Badges.jsx`
- **Variants:** `Type` = Completed, In Progress, Not Started, Complete, Incomplete, Priority High, Priority Low, Trend Down, Category, Activity, Count, New, Received
- **Properties:** none
- **States:** default only
- **Dependencies:** `Icons/Arrow Down`

#### Data Display/Chip

**Purpose and usage:** Small fact with an icon, ear tag or a "+10" overflow count.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3186](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3186), formerly `Data Display / Chip`
- **React:** `Chip` in `design-system/src/components/DataDisplay/Badges.jsx`
- **Variants:** `Type` = Icon, Ear Tag, Overflow; `Surface` = Tint, White, Green
- **Only these combinations exist:**
  - Tint and White: Icon, Ear Tag, Overflow
  - Green: Overflow
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Age`
  - `Label` (text), default `2 years`
  - `Ear tag` (text), default `A-1024`
  - `Count` (text), default `+10`
- **States:** default only
- **Dependencies:** `Icons/Age`, `Icons/Tag Filled`

#### Data Display/Fact Chip

**Purpose and usage:** Icon, label and value in one chip, used in the dashboard widgets.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:3609](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-3609), formerly `Data Display / Fact Chip`
- **React:** `FactChip` in `design-system/src/components/DataDisplay/Badges.jsx`
- **Variants:** `Surface` = Tint, White
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Scheduler`
  - `Show icon` (true/false), default `true`
  - `Label` (text), default `Label`
  - `Show value` (true/false), default `true`
  - `Value` (text), default `Value`
- **States:** default only
- **Dependencies:** `Icons/Scheduler`

#### Data Display/Detail Item/Default

**Purpose and usage:** Label and value pair on detail screens.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3191](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3191), formerly `Data Display / Detail Item`
- **React:** `DetailItem` in `design-system/src/components/DataDisplay/DetailItem.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Label`
  - `Value` (text), default `Value`
- **States:** default only
- **Dependencies:** none

#### Data Display/Cattle Card

**Purpose and usage:** Animal in the card view of Manage Cattle.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3563](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3563), formerly `Data Display / Cattle Card`
- **React:** `CattleCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** `State` = Default, Selected, Locked
- **Properties:**
  - `Ear tag` (text), default `A-1024`
- **States:** Default, Selected, Locked (`State`)
- **Dependencies:** `Icons/Tag Filled`, `Forms/Checkbox`, `Data Display/Chip`, `Icons/Yearling`, `Data Display/Status Badge`, `Icons/Tick`, `Icons/Lock`

#### Data Display/Summary Card/Default

**Purpose and usage:** Headline figure with an icon, for example total income.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3568](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3568), formerly `Data Display / Summary Card`
- **React:** `SummaryCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** none
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Income`
  - `Value` (text), default `$300,000`
  - `Label` (text), default `Total Income`
- **States:** default only
- **Dependencies:** `Icons/Income`

#### Data Display/KPI Card/Default

**Purpose and usage:** Compact count on the dashboard with the cattle illustration.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3580](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3580), formerly `Data Display / KPI Card`
- **React:** `KpiCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** none
- **Properties:**
  - `Value` (text), default `477`
  - `Label` (text), default `Total Animals`
- **States:** default only
- **Dependencies:** `Icons/Right Caret`

#### Data Display/Metric Tile/Default

**Purpose and usage:** Small measure tile.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3592](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3592), formerly `Data Display / Metric Tile`
- **React:** `MetricTile` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Metric`
  - `Value` (text), default `550 kgs`
- **States:** default only
- **Dependencies:** none

#### Data Display/Tracker Tile

**Purpose and usage:** Activity tracker tile in four tints.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:4886](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-4886), formerly `Data Display / Tracker Tile`
- **React:** `TrackerTile` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** `Tint` = Blue, Purple, Pink, Yellow
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Castration`
  - `Caption` (text), default `Caption`
  - `Value` (text), default `100`
- **States:** default only
- **Dependencies:** `Icons/Castration`

#### Data Display/Activity Card

**Purpose and usage:** Choice in Select Activity.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3650](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3650), formerly `Data Display / Activity Card`
- **React:** `ActivityCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** `State` = Default, Selected, Locked
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Scales`
  - `Title` (text), default `Activity title`
  - `Show new badge` (true/false), default `false`
  - `Description` (text), default `What this activity records and when to use it.`
- **States:** Default, Selected, Locked (`State`)
- **Dependencies:** `Icons/Scales`, `Data Display/Tag`, `Icons/Lock`

#### Data Display/Latest Activity Card/Default

**Purpose and usage:** Recent activity with a suggestion for other animals.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5216](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5216), formerly `Data Display / Latest Activity Card`
- **React:** `LatestActivityCard` in `design-system/src/components/DataDisplay/LatestActivityCard.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Activity Name`
  - `Meta` (text), default `2hr ago by John Doe`
  - `Suggestion` (text), default `Consider doing [Activity Name] on these animals`
- **States:** default only
- **Dependencies:** `Icons/Activities`, `Data Display/Chip`, `Icons/Tag Filled`

#### Data Display/User Card/Default

**Purpose and usage:** Worker or contact summary.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3655](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3655), formerly `Data Display / User Card`
- **React:** `UserCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** none
- **Properties:**
  - `Initials` (text), default `AJ`
  - `Name` (text), default `Alex Johnson`
  - `Role` (text), default `Ranch hand`
- **States:** default only
- **Dependencies:** none

#### Data Display/Location Card

**Purpose and usage:** Pasture, pen or building with capacity.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3747](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3747), formerly `Data Display / Location Card`
- **React:** `LocationCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** `State` = Default, Locked
- **Properties:**
  - `Name` (text), default `North field`
- **States:** Default, Locked (`State`)
- **Dependencies:** `Icons/Locations`, `Data Display/Chip`, `Icons/Purchase Order`, `Icons/Cow`, `Data Display/Progress Bar`, `Icons/Lock`, `Actions/Text Link`

#### Data Display/Inventory Card/Default

**Purpose and usage:** Stock item with facts and a donut chart.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3704](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3704), formerly `Data Display / Inventory Card`
- **React:** `InventoryCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** none
- **Properties:**
  - `Name` (text), default `Silage`
  - `Fact 1 label` (text), default `Total Quantity`
  - `Fact 1 value` (text), default `100 kg`
  - `Fact 2 label` (text), default `Last Purchased`
  - `Fact 2 value` (text), default `11 Jan, 2025`
  - `Fact 3 label` (text), default `Purchased by`
  - `Fact 3 value` (text), default `John Doe`
- **States:** default only
- **Dependencies:** `Icons/Edit`, `Icons/Delete`, `Actions/Text Link`, `Data Display/Chart/Donut`

#### Data Display/Import Status Card

**Purpose and usage:** Result groups after an import.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3782](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3782), formerly `Data Display / Import Status Card`
- **React:** `ImportStatusCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** `Status` = Ready, Duplicate, Failed; `Selected` = No, Yes
- **Properties:**
  - `Count` (text), default `24`
  - `Description` (text), default `Short explanation of this group.`
- **States:** Ready, Duplicate, Failed (`Status`); No, Yes (`Selected`)
- **Dependencies:** none

#### Data Display/Set-up Step Card

**Purpose and usage:** Onboarding step for ranch, pastures and cattle.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48938:3852](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3852), formerly `Data Display / Set-up Step Card`
- **React:** `SetupStepCard` in `design-system/src/components/DataDisplay/Cards.jsx`
- **Variants:** `Status` = Completed, In Progress, Not Started
- **Properties:**
  - `Step` (text), default `STEP 01`
  - `Icon` (icon or component swap), default `Icons/Ranch Management`
  - `Title` (text), default `Step title`
  - `Description` (text), default `What this step sets up and why it matters.`
  - `Summary` (text), default `Ranch Added`
- **States:** Completed, In Progress, Not Started (`Status`)
- **Dependencies:** `Icons/Ranch Management`, `Data Display/Tag`, `Actions/Button`

#### Data Display/Progress Bar

**Purpose and usage:** Capacity bar. Orange marks a location close to its limit.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48936:3678](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48936-3678), formerly `Data Display / Progress Bar`
- **React:** `ProgressBar` in `design-system/src/components/DataDisplay/ProgressBar.jsx`
- **Variants:** `Tone` = Primary, Warning
- **Properties:**
  - `Current` (text), default `56 animals`
  - `Capacity` (text), default `100 capacity`
- **States:** default only
- **Dependencies:** none

#### Data Display/Activity Timeline

**Purpose and usage:** Activities on the History page, newest first.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49085:5476](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49085-5476)
- **React:** `ActivityTimeline` in `design-system/src/components/DataDisplay/ActivityTimeline.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Note:** the History template shows the details in `Data Display/Activity Timeline/Details Panel`.
- **Dependencies:** `Data Display/Activity Timeline/Item`, `Icons/Weight Measurement`, `Icons/Transfer`, `Icons/Scales`, `Icons/Home`, `Icons/Notification Option`

#### Data Display/Activity Timeline/Item

**Purpose and usage:** One activity on the timeline. The four circle colors take turns down the list and do not show the category. Swap the icon for the activity.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49085:4950](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49085-4950)
- **React:** `ActivityTimelineItem` in `design-system/src/components/DataDisplay/ActivityTimeline.jsx`
- **Variants:** `Color` = Primary, Black, Tertiary, Secondary; `State` = Default, Hover
- **Properties:**
  - `Date` (text), default `Wed, 23 Dec, 2026 | 16:10`
  - `Activity` (text), default `Weight Measurement`
  - `Name` (text), default `Alex Johnson`
  - `Animals` (text), default `on 90 animals`
  - `Farm` (text), default `Texas Farm`
  - `Icon` (icon or component swap), default `Icons/Weight Measurement`
  - `Show line` (true/false), default `true`
- **States:** Default, Hover (`State`)
- **Note:** in React, put it in a list with the class `cl-timeline`. `ActivityTimeline` does that for a list of activities, and sets the circle colors by position. `selected` marks the activity whose details are open.
- **Dependencies:** `Icons/Weight Measurement`, `Icons/Home`, `Icons/Notification Option`

#### Data Display/Activity Timeline/Menu

**Purpose and usage:** Opens from the round button on an activity.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49085:5491](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49085-5491)
- **React:** `ActivityTimeline` in `design-system/src/components/DataDisplay/ActivityTimeline.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Note:** in React, `ActivityTimeline` opens this menu when `onHistory` or `onEdit` is passed. There is no separate component to import.
- **Dependencies:** `Forms/Dropdown/Menu Item`, `Icons/History`, `Icons/Edit Line`

#### Data Display/Activity Timeline/Details Panel

**Purpose and usage:** Side panel that opens from View details on an activity.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49091:4856](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49091-4856)
- **React:** `ActivityDetails` in `design-system/src/components/DataDisplay/ActivityDetails.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `New Treatment`
- **States:** default only
- **Note:** in React, put it in `Backdrop` to show it over a page. It is built on `FilterDrawer`, without the buttons.
- **Dependencies:** `Data Display/Chip`, `Data Display/Detail Item/Default`, `Icons/Close`, `Icons/Tag Filled`

#### Data Display/History Accordion

**Purpose and usage:** Activities of one month on a timeline. Open a month to see its activities, then open an activity to see its details.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49080:4709](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49080-4709)
- **React:** `HistoryAccordion` in `design-system/src/components/DataDisplay/HistoryAccordion.jsx`
- **Variants:** `Open` = Activity, Month, None
- **Properties:**
  - `Month` (text), default `December 2026`
  - `Count` (text), default `4 Activities`
- **States:** Activity, Month, None (`Open`)
- **Dependencies:** `Data Display/History Row`, `Data Display/Timeline Item`, `Data Display/Chip`, `Icons/Minus`, `Icons/Plus`, `Icons/History`, `Icons/Edit Line`, `Icons/Tag Filled`, `Icons/Down Caret`, `Icons/Up Caret`

#### Data Display/History Row

**Purpose and usage:** One activity in the history. Expanded shows the details, four to a row.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3533](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3533), formerly `Data Display / History Row`
- **React:** `HistoryRow` in `design-system/src/components/DataDisplay/HistoryRow.jsx`
- **Variants:** `Expanded` = No, Yes
- **Properties:**
  - `Day` (text), default `23`
  - `Weekday` (text), default `Wed`
  - `Title` (text), default `Weight Measurement`
  - `Meta` (text), default `Weight: 550 lbs · Animal count: 90`
  - `Show notes` (true/false), default `false`
- **States:** No, Yes (`Expanded`)
- **Note:** in React, the weekday goes in the `month` prop.
- **Dependencies:** `Data Display/Chip`, `Icons/History`, `Icons/Edit Line`, `Icons/Tag Filled`, `Icons/Down Caret`, `Icons/Up Caret`

#### Data Display/Timeline Item

**Purpose and usage:** Dot and line beside a history row. Open marks the activity whose details are showing.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49080:4432](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49080-4432)
- **React:** `HistoryAccordion` in `design-system/src/components/DataDisplay/HistoryAccordion.jsx`
- **Variants:** `State` = Default, Open
- **Properties:**
  - `Show line` (true/false), default `true`
- **States:** Default, Open (`State`)
- **Note:** in React, `HistoryAccordion` draws the dots and line. There is no separate component to import.
- **Dependencies:** none

#### Data Display/Widget/Default

**Purpose and usage:** Dashboard container. Swap Item 1 to 3 for any widget item, or hide them.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5285](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5285), formerly `Data Display / Widget`
- **React:** `Widget` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Widget title`
  - `Show help` (true/false), default `true`
  - `Show item 1` (true/false), default `true`
  - `Item 1` (icon or component swap), default `Data Display/Widget/Pasture Alert Item`
  - `Show item 2` (true/false), default `true`
  - `Item 2` (icon or component swap), default `Data Display/Widget/Pasture Alert Item`
  - `Show item 3` (true/false), default `false`
  - `Item 3` (icon or component swap), default `Data Display/Widget/Pasture Alert Item`
- **States:** default only
- **Dependencies:** `Icons/Help`, `Actions/Text Link`, `Data Display/Widget/Pasture Alert Item`, `Icons/Warning`, `Icons/Arrow Down`

#### Data Display/Widget/Calving Item

**Purpose and usage:** Cow ready for calving, coloured by priority.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:4987](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-4987), formerly `Data Display / Calving Item`
- **React:** `CalvingItem` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** `Priority` = Low, Medium
- **Properties:**
  - `Ear tag` (text), default `Ear-7546798`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`, `Icons/Right Caret`, `Data Display/Fact Chip`, `Icons/Feed Plan`, `Icons/Scheduler`

#### Data Display/Widget/Pasture Alert Item

**Purpose and usage:** Grazing days and forage left. Orange is a warning, red needs action.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5030](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5030), formerly `Data Display / Pasture Alert Item`
- **React:** `PastureAlertItem` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** `Level` = Warning, Urgent
- **Properties:**
  - `Name` (text), default `Prairie Pasture`
  - `Animals` (text), default `50 Animals`
  - `Value` (text), default `2,500 lbs`
  - `Value label` (text), default `Forage Available`
  - `Show trend` (true/false), default `true`
  - `Trend` (text), default `5% less than yesterday`
- **States:** Warning, Urgent (`Level`)
- **Dependencies:** `Icons/Warning`, `Icons/Arrow Down`

#### Data Display/Widget/Animal Alert Item

**Purpose and usage:** Animal to keep an eye on.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5035](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5035), formerly `Data Display / Animal Alert Item`
- **React:** `AnimalAlertItem` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** none
- **Properties:**
  - `Ear tag` (text), default `Ear-76546`
  - `Note` (text), default `Calving performed 1 day ago.`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`

#### Data Display/Widget/Task Item

**Purpose and usage:** Upcoming task with activity, time and animals.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5048](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5048), formerly `Data Display / Task Item`
- **React:** `TaskItem` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Breed`
  - `Assignee` (text), default `Assigned to Ranch Owner`
  - `Activity icon` (icon or component swap), default `Icons/Feed Plan`
  - `Activity` (text), default `Breeding`
- **States:** default only
- **Dependencies:** `Icons/Menus Planner`, `Icons/Feed Plan`, `Data Display/Fact Chip`, `Icons/Scheduler`, `Icons/Clock`, `Data Display/Chip`, `Icons/Tag Filled`

#### Data Display/Widget/Activity Alert Item

**Purpose and usage:** Recommended activity with ignore and perform actions.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5119](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5119), formerly `Data Display / Activity Alert Item`
- **React:** `ActivityAlertItem` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** none
- **Properties:**
  - `Ear tag` (text), default `Ear-76546`
  - `Activity icon` (icon or component swap), default `Icons/Pregnancy Check`
  - `Activity` (text), default `Pregnancy Check`
  - `Description` (text), default `Alert detail`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`, `Icons/Pregnancy Check`, `Data Display/Fact Chip`, `Icons/Feed Plan`, `Actions/Button`

#### Data Display/Widget/Worker Item

**Purpose and usage:** Worker with their last activity.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48940:5175](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48940-5175), formerly `Data Display / Worker Item`
- **React:** `WorkerItem` in `design-system/src/components/DataDisplay/Widget.jsx`
- **Variants:** none
- **Properties:**
  - `Initials` (text), default `JD`
  - `Name` (text), default `John Doe`
  - `Last seen` (text), default `Active 2d ago`
  - `Last activity` (text), default `Last Activity | Weight Measurement | 2d ago`
- **States:** default only
- **Dependencies:** `Data Display/Chip`, `Icons/Tag Filled`

#### Data Display/Chart/Bar

**Purpose and usage:** Income and expenses by month. Resize the bars to match the data.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3538](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3538), formerly `Data Display / Bar Chart`
- **React:** `BarChart` in `design-system/src/components/DataDisplay/BarChart.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Chart title`
  - `Series 1` (text), default `Income`
  - `Series 2` (text), default `Expenses`
- **States:** default only
- **Dependencies:** none

#### Data Display/Chart/Line

**Purpose and usage:** Rainfall trend with a threshold. Values above it turn red.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3582](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3582), formerly `Data Display / Line Chart`
- **React:** `LineChart` in `design-system/src/components/DataDisplay/LineChart.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Weekly Average`
  - `Value` (text), default `5.6 mm / day`
  - `Period` (text), default `Daily`
  - `Location` (text), default `All Locations`
- **States:** default only
- **Dependencies:** `Icons/Down Caret`

#### Data Display/Chart/Donut

**Purpose and usage:** Share by category. Edit slice angles with the arc handles.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3676](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3676), formerly `Data Display / Donut Chart`
- **React:** `DonutChart` in `design-system/src/components/DataDisplay/DonutChart.jsx`
- **Variants:** none
- **Properties:**
  - `Item 1` (text), default `Building A | 30 Kg`
  - `Item 2` (text), default `Building B | 20 Kg`
  - `Item 3` (text), default `Building C | 17 Kg`
  - `Item 4` (text), default `Building D | 14 Kg`
  - `Item 5` (text), default `Building E | 38 Kg`
- **States:** default only
- **Dependencies:** none

#### Data Display/Chart/Line Range

**Purpose and usage:** Line chart with one highlighted period. Move the two dashed lines, dots and shaded area to mark another period.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49003:3926](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49003-3926)
- **React:** `LineRangeChart` in `design-system/src/components/DataDisplay/LineRangeChart.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Monthly weight change`
  - `Change` (text), default `+4`
- **States:** default only
- **Note:** designed from reference pictures, not taken from a product screen. The data is sample data.
- **Dependencies:** none

#### Data Display/Chart/Area

**Purpose and usage:** Area chart for many data points. Move the dot and its marker line together to highlight another point.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49003:4011](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49003-4011)
- **React:** `AreaChart` in `design-system/src/components/DataDisplay/AreaChart.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Average weight`
- **States:** default only
- **Note:** designed from reference pictures, not taken from a product screen. The data is sample data.
- **Dependencies:** none

#### Data Display/Chart/Stacked Bar

**Purpose and usage:** Stacked bar chart with three series. Bars start at 0. Only the top segment has rounded corners.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [49003:4080](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49003-4080)
- **React:** `StackedBarChart` in `design-system/src/components/DataDisplay/StackedBarChart.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Feed usage`
  - `Series 1` (text), default `Hay`
  - `Series 2` (text), default `Silage`
  - `Series 3` (text), default `Grain`
- **States:** default only
- **Note:** designed from reference pictures, not taken from a product screen. The data is sample data.
- **Dependencies:** none

#### Data Display/Calendar/Day

**Purpose and usage:** One day in the month view. Today has a green date.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3789](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3789), formerly `Data Display / Calendar Day`
- **React:** `CalendarDay` in `design-system/src/components/DataDisplay/Calendar.jsx`
- **Variants:** `Today` = No, Yes
- **Properties:**
  - `Day` (text), default `12`
  - `Show event 1` (true/false), default `true`
  - `Show event 2` (true/false), default `true`
  - `More label` (text), default `3 more`
  - `Show more` (true/false), default `true`
- **States:** No, Yes (`Today`)
- **Dependencies:** `Data Display/Calendar/Event`

#### Data Display/Calendar/Event

**Purpose and usage:** Event bar on the calendar.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3766](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3766), formerly `Data Display / Calendar Event`
- **React:** `CalendarEvent` in `design-system/src/components/DataDisplay/Calendar.jsx`
- **Variants:** `Type` = Orange, Green, Blue, Cancelled, Pending
- **Properties:**
  - `Label` (text), default `Event name`
- **States:** default only
- **Dependencies:** none

#### Data Display/Chat/Bubble

**Purpose and usage:** Message in the assistant chat.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3794](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3794), formerly `Data Display / Chat Bubble`
- **React:** `ChatBubble` in `design-system/src/components/DataDisplay/Chat.jsx`
- **Variants:** none
- **Properties:**
  - `Message` (text), default `Message text`
- **States:** default only
- **Dependencies:** none

#### Data Display/Chat/Input

**Purpose and usage:** Message box with microphone and send.

- **Category:** Data Display
- **Figma section:** Web, E. Data Display
- **Figma node:** [48937:3801](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48937-3801), formerly `Data Display / Chat Input`
- **React:** `ChatInput` in `design-system/src/components/DataDisplay/Chat.jsx`
- **Variants:** none
- **Properties:**
  - `Placeholder` (text), default `Type your message`
- **States:** default only
- **Dependencies:** `Icons/Microphone`, `Actions/Icon Button`, `Icons/Send`

### Feedback

#### Feedback/Modal

**Purpose and usage:** Dialogs found in the product. Place on Feedback/Backdrop/Default. Confirm is for yes or no questions, Form holds fields, Import warns about duplicates.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3537](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3537), formerly `Feedback / Modal`
- **React:** `Modal` in `design-system/src/components/Feedback/Modal.jsx`
- **Variants:** `Type` = Confirm, Success, Loading, Import, Form
- **Properties:**
  - `File name` (text), default `File02.xls`
  - `File size` (text), default `245 KB`
  - `Status` (text), default `Importing...`
- **States:** default only
- **Dependencies:** `Actions/Button`, `States/Spinner/Default`, `Feedback/Inline Alert/Default`, `Forms/Input/Text`, `Forms/Dropdown`, `Icons/Down Chevron`

#### Feedback/Modal/Add Ranch

**Purpose and usage:** Form dialog for adding a ranch. Same layout as the Form type of Feedback/Modal.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [49016:3978](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49016-3978)
- **React:** `AddRanch` in `design-system/src/components/Feedback/AddRanch.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Forms/Input/Text`, `Forms/Section Label/Default`, `Forms/Choice Pill`, `Actions/Button`, `Icons/Tick`

#### Feedback/Backdrop/Default

**Purpose and usage:** Dimmed layer behind modals and drawers.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3542](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3542), formerly `Feedback / Backdrop`
- **React:** `Backdrop` in `design-system/src/components/Feedback/Backdrop.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

#### Feedback/Filter Drawer/Default

**Purpose and usage:** Right-hand panel with filters.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3548](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3548), formerly `Feedback / Filter Drawer`
- **React:** `FilterDrawer` in `design-system/src/components/Feedback/FilterDrawer.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Filters`
- **States:** default only
- **Dependencies:** `Icons/Close`, `Forms/Dropdown`, `Icons/Down Chevron`, `Forms/Section Label/Default`, `Forms/Range Slider/Default`, `Actions/Text Link`, `Actions/Button`

#### Feedback/Notification Panel/Default

**Purpose and usage:** Opens from the bell in the header.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3650](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3650), formerly `Feedback / Notification Panel`
- **React:** `NotificationPanel` in `design-system/src/components/Feedback/NotificationPanel.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Notifications`
  - `Today label` (text), default `Today`
  - `Earlier label` (text), default `Earlier`
- **States:** default only
- **Dependencies:** `Feedback/Notification Panel/Item`, `Icons/Bell`, `Data Display/Chip`, `Icons/Tag Filled`

#### Feedback/Notification Panel/Item

**Purpose and usage:** Unread items are tinted, read items are white.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3645](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3645), formerly `Feedback / Notification Item`
- **React:** `NotificationItem` in `design-system/src/components/Feedback/NotificationPanel.jsx`
- **Variants:** `State` = Unread, Read
- **Properties:**
  - `Icon` (icon or component swap), default `Icons/Bell`
  - `Title` (text), default `Notification title`
  - `Show ear tag` (true/false), default `true`
  - `Time` (text), default `2h ago`
  - `Message` (text), default `What happened and which animal or task it concerns.`
- **States:** Unread, Read (`State`)
- **Dependencies:** `Icons/Bell`, `Data Display/Chip`, `Icons/Tag Filled`

#### Feedback/Inline Alert/Default

**Purpose and usage:** Warning strip inside dialogs.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3420](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3420), formerly `Feedback / Inline Alert`
- **React:** `InlineAlert` in `design-system/src/components/Feedback/InlineAlert.jsx`
- **Variants:** none
- **Properties:**
  - `Message` (text), default `04 duplicate records have also been found.`
- **States:** default only
- **Dependencies:** none

#### Feedback/Toast

**Purpose and usage:** Short message after an action, such as a save or an import. Success comes from the Pedigree screen; Error, Warning and Info follow the same layout.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [49008:3850](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49008-3850)
- **React:** `Toast` in `design-system/src/components/Feedback/Toast.jsx`
- **Variants:** `Type` = Success, Error, Warning, Info
- **Properties:**
  - `Message` (text), default `Message text`
  - `Show close` (true/false), default `false`
- **States:** default only
- **Note:** in React, the close button shows when `onClose` is passed. There is no separate `Show close` prop.
- **Dependencies:** `Icons/Close`, `Icons/Tick`

#### Feedback/Tooltip/Default

**Purpose and usage:** Green tooltip with a pointer.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3744](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3744), formerly `Feedback / Tooltip`
- **React:** `Tooltip` in `design-system/src/components/Feedback/Tooltip.jsx`
- **Variants:** none
- **Properties:**
  - `Text` (text), default `Tooltip text`
- **States:** default only
- **Dependencies:** none

#### Feedback/Trial Banner/Default

**Purpose and usage:** Plan notice at the top of the app.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3754](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3754), formerly `Feedback / Trial Banner`
- **React:** `TrialBanner` in `design-system/src/components/Feedback/TrialBanner.jsx`
- **Variants:** none
- **Properties:**
  - `Message` (text), default `Your trial ends in 7 days.`
  - `Show close` (true/false), default `true`
- **States:** default only
- **Dependencies:** `Icons/Close`

#### Feedback/Recommendation Popover/Default

**Purpose and usage:** Suggested next step with two actions.

- **Category:** Feedback
- **Figma section:** Web, F. Feedback and Overlays
- **Figma node:** [48938:3764](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3764), formerly `Feedback / Recommendation Popover`
- **React:** `RecommendationPopover` in `design-system/src/components/Feedback/RecommendationPopover.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Recommendation title`
  - `Body` (text), default `Why this is suggested and what will happen.`
- **States:** default only
- **Dependencies:** `Actions/Button`

### States

#### States/Spinner/Default

**Purpose and usage:** Loading indicator used while importing.

- **Category:** States
- **Figma section:** Web, G. UI States
- **Figma node:** [48938:3427](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3427), formerly `States / Spinner`
- **React:** `Spinner` in `design-system/src/components/States/Spinner.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

#### States/Empty State/Default

**Purpose and usage:** Shown when a list has no records.

- **Category:** States
- **Figma section:** Web, G. UI States
- **Figma node:** [48938:3857](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-3857), formerly `States / Empty State`
- **React:** `EmptyState` in `design-system/src/components/States/EmptyState.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `No Records Available`
  - `Description` (text), default `Explain why the list is empty and what to do next.`
- **States:** default only
- **Dependencies:** none

#### States/Locked State/Default

**Purpose and usage:** Covers a page that the current plan does not include. Place it over the blurred content.

- **Category:** States
- **Figma section:** Web, G. UI States
- **Figma node:** [48938:4007](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48938-4007), formerly `States / Locked State`
- **React:** `LockedState` in `design-system/src/components/States/LockedState.jsx`
- **Variants:** none
- **Properties:**
  - `Message` (text), default `You don't have access to this feature in your current subscription tier. Upgrade to use it in Cattlytics.`
- **States:** default only
- **Dependencies:** `Actions/Button`

### Mobile Navigation

#### Mobile/Navigation/Status Bar

**Purpose and usage:** Phone status bar at the top of every screen.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49031:3864](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-3864)
- **React:** `MobileStatusBar` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

#### Mobile/Navigation/Home Indicator

**Purpose and usage:** Phone home indicator at the bottom of every screen.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49031:3896](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-3896)
- **React:** `MobileHomeIndicator` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

#### Mobile/Navigation/Header

**Purpose and usage:** Title for inner screens, Home for the dashboard, Menu for the main menu. Swap or hide the icons as needed.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:3954](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-3954)
- **React:** `MobileHeader` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `Type` = Title, Home, Menu
- **Properties:**
  - `Title` (text), default `Screen title`
  - `Leading icon` (icon or component swap), default `Icons/Back`
  - `Trailing icon 1` (icon or component swap), default `Icons/Delete`
  - `Trailing icon 2` (icon or component swap), default `Icons/Edit Line`
  - `Show trailing 1` (true/false), default `true`
  - `Show trailing 2` (true/false), default `true`
- **States:** default only
- **Dependencies:** `Mobile/Navigation/Status Bar`, `Icons/Back`, `Icons/Delete`, `Icons/Edit Line`, `Icons/Menu`, `Mobile/Actions/Sync Button`, `Icons/Set to Reference`

#### Mobile/Navigation/Tabs

**Purpose and usage:** Sits right under the header.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4052](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4052)
- **React:** `MobileTabs` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `Count` = 2, 3, 4
- **Properties:** none
- **States:** default only
- **Dependencies:** `Mobile/Navigation/Tabs/Item`

#### Mobile/Navigation/Tabs/Item

**Purpose and usage:** Single tab.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:3996](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-3996)
- **React:** `MobileTabItem` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `State` = Default, Selected
- **Properties:**
  - `Label` (text), default `Tab label`
- **States:** Default, Selected (`State`)
- **Dependencies:** none

#### Mobile/Navigation/Bottom Navigation

**Purpose and usage:** Main navigation. The active item turns green and uses a filled icon where one exists.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4420](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4420)
- **React:** `MobileBottomNavigation` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `Active` = Dashboard, Cattle, Activities, Timeline, Notifications
- **Properties:** none
- **States:** Dashboard, Cattle, Activities, Timeline, Notifications (`Active`)
- **Dependencies:** `Mobile/Navigation/Bottom Navigation/Item`, `Icons/Chart Pie`, `Icons/Lots`, `Icons/Activities`, `Icons/Scheduler`, `Icons/Bell`, `Mobile/Navigation/Home Indicator`, `Icons/Ration`, `Mobile/Icons/Cow Filled`, `Icons/Bell Filled`

#### Mobile/Navigation/Bottom Navigation/Item

**Purpose and usage:** One destination. The badge is for new notifications.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4162](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4162)
- **React:** `MobileBottomNavigationItem` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `State` = Default, Selected
- **Properties:**
  - `Label` (text), default `Label`
  - `Icon` (icon or component swap), default `Icons/Activities`
  - `Show badge` (true/false), default `false`
  - `Badge count` (text), default `10`
- **States:** Default, Selected (`State`)
- **Dependencies:** `Icons/Activities`

#### Mobile/Icons/Cow Filled

**Purpose and usage:** Selected state of Cattle in the bottom navigation.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4116](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4116)
- **React:** `MobileCowFilled` in `design-system/src/components/Mobile/icons.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

#### Mobile/Navigation/Menu Item

**Purpose and usage:** Row in the main menu and the activity list.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4478](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4478)
- **React:** `MobileMenuItem` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `Type` = Default, Coming Soon, Sign Out
- **Properties:**
  - `Label` (text), default `Menu item`
- **States:** default only
- **Dependencies:** `Icons/Users`, `Icons/Right Caret`, `Icons/Logout`

#### Mobile/Navigation/Section Pill

**Purpose and usage:** Switches between sections of a profile or activity groups. The row scrolls sideways.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4520](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4520)
- **React:** `MobileSectionPill` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `State` = Default, Selected
- **Properties:**
  - `Label` (text), default `Section`
- **States:** Default, Selected (`State`)
- **Dependencies:** none

#### Mobile/Navigation/Period Pill

**Purpose and usage:** Time range above a chart.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4558](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4558)
- **React:** `MobilePeriodPill` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `State` = Default, Selected
- **Properties:**
  - `Label` (text), default `6 Months`
- **States:** Default, Selected (`State`)
- **Dependencies:** none

#### Mobile/Navigation/Stepper/Item

**Purpose and usage:** One set-up step.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4600](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4600)
- **React:** `MobileStepperItem` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** `State` = Done, Current, Upcoming
- **Properties:**
  - `Number` (text), default `02`
- **States:** Done, Current, Upcoming (`State`)
- **Dependencies:** `Icons/Tick`

#### Mobile/Navigation/Stepper

**Purpose and usage:** Three set-up steps after sign up.

- **Category:** Mobile Navigation
- **Figma section:** Mobile, A. Navigation
- **Figma node:** [49035:4643](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49035-4643)
- **React:** `MobileStepper` in `design-system/src/components/Mobile/Navigation.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Mobile/Navigation/Stepper/Item`, `Icons/Tick`

### Mobile Actions

#### Mobile/Actions/Button

**Purpose and usage:** Main button. Large is 48 high, small is 40. White is used on the dark selection bar.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:3953](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-3953)
- **React:** `MobileButton` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** `Type` = Primary, Secondary, Outline, Danger, White, Disabled; `Size` = Large, Small
- **Only these combinations exist:**
  - Large: Primary, Secondary, Outline, Danger, White
  - Small: Primary, Outline, Disabled
- **Properties:**
  - `Label` (text), default `Button label`
- **States:** default only
- **Dependencies:** none

#### Mobile/Actions/Sync Button

**Purpose and usage:** Saves offline data. Sits in the dashboard header.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:3996](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-3996)
- **React:** `MobileSyncButton` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Sync Now`
- **States:** default only
- **Dependencies:** `Icons/Set to Reference`

#### Mobile/Actions/Floating Button

**Purpose and usage:** Main action of a list screen, bottom right.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:4032](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-4032)
- **React:** `MobileFloatingButton` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Add Group`
  - `Icon` (icon or component swap), default `Icons/Plus`
- **States:** default only
- **Dependencies:** `Icons/Plus`

#### Mobile/Actions/Text Link

**Purpose and usage:** Link beside a section title.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:4064](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-4064)
- **React:** `MobileTextLink` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `View All`
- **States:** default only
- **Dependencies:** none

#### Mobile/Actions/Social Button

**Purpose and usage:** Sign in or sign up with another account.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:4123](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-4123)
- **React:** `MobileSocialButton` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** `Provider` = Google, Apple
- **Properties:**
  - `Label` (text), default `Sign in with`
- **States:** default only
- **Dependencies:** none

#### Mobile/Actions/Assistant Button

**Purpose and usage:** Opens the AI assistant. Floats above the bottom navigation.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:4171](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-4171)
- **React:** `MobileAssistantButton` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** none

#### Mobile/Actions/Bottom Actions

**Purpose and usage:** Fixed bar at the bottom of forms and detail screens.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:4228](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-4228)
- **React:** `MobileBottomActions` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** `Type` = Two Buttons, Cancel and Button, One Button
- **Properties:** none
- **States:** default only
- **Dependencies:** `Mobile/Actions/Button`, `Mobile/Navigation/Home Indicator`

#### Mobile/Actions/Selection Bar

**Purpose and usage:** Shown when list items are selected.

- **Category:** Mobile Actions
- **Figma section:** Mobile, B. Buttons and Actions
- **Figma node:** [49031:4288](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49031-4288)
- **React:** `MobileSelectionBar` in `design-system/src/components/Mobile/Actions.jsx`
- **Variants:** `Type` = With Actions, Compact
- **Properties:**
  - `Count` (text), default `Selected animals: 2`
- **States:** default only
- **Dependencies:** `Mobile/Actions/Button`

### Mobile Forms

#### Mobile/Forms/Input

**Purpose and usage:** Field for text, lists, dates, numbers with a unit, and passwords. An empty field shows only the placeholder.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4170](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4170)
- **React:** `MobileInput` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** `Type` = Text, Select, Date, Unit, Password; `State` = Filled, Empty
- **Properties:**
  - `Label` (text), default `Field label`
  - `Required` (true/false), default `true`
- **States:** Filled, Empty (`State`)
- **Dependencies:** `Icons/Down Caret`, `Icons/Scheduler`, `Icons/Eye Closed`

#### Mobile/Forms/Text Area

**Purpose and usage:** Longer notes and details.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4216](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4216)
- **React:** `MobileTextArea` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Notes`
  - `Value` (text), default `Lorem ipsum`
  - `Required` (true/false), default `false`
- **States:** default only
- **Dependencies:** none

#### Mobile/Forms/Search

**Purpose and usage:** White on tinted pages, tinted inside a white header.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4256](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4256)
- **React:** `MobileSearch` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** `Background` = White, Tinted
- **Properties:**
  - `Placeholder` (text), default `Search by tags`
- **States:** default only
- **Dependencies:** `Icons/Search`

#### Mobile/Forms/Radio Card

**Purpose and usage:** Full width option for a single choice.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4301](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4301)
- **React:** `MobileRadioCard` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:**
  - `Label` (text), default `Option title`
- **States:** No, Yes (`Selected`)
- **Dependencies:** `Forms/Radio`

#### Mobile/Forms/Selection Check

**Purpose and usage:** Marks a selected card in a list.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4339](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4339)
- **React:** `MobileSelectionCheck` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** `Selected` = No, Yes
- **Properties:** none
- **States:** No, Yes (`Selected`)
- **Dependencies:** `Icons/Tick`

#### Mobile/Forms/Toggle Row

**Purpose and usage:** Setting with an on and off switch.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4381](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4381)
- **React:** `MobileToggleRow` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** `On` = No, Yes
- **Properties:**
  - `Label` (text), default `Show individual weights`
- **States:** No, Yes (`On`)
- **Dependencies:** `Forms/Toggle`

#### Mobile/Forms/File Upload

**Purpose and usage:** Adds an image or a file.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4421](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4421)
- **React:** `MobileFileUpload` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `File Upload`
- **States:** default only
- **Dependencies:** `Icons/Media Library`

#### Mobile/Forms/Weight Row

**Purpose and usage:** Weight for one animal. Repeats in a scrolling list.

- **Category:** Mobile Forms
- **Figma section:** Mobile, C. Form Elements
- **Figma node:** [49036:4459](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49036-4459)
- **React:** `MobileWeightRow` in `design-system/src/components/Mobile/Forms.jsx`
- **Variants:** none
- **Properties:**
  - `Tag` (text), default `EAR-1234567`
  - `Value` (text), default `400`
  - `Unit` (text), default `Kg`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`

### Mobile Data Display

#### Mobile/Data Display/Info Chip

**Purpose and usage:** Small fact with an icon, such as area, breed type or date.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4104](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4104)
- **React:** `MobileInfoChip` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `100 acres`
  - `Icon` (icon or component swap), default `Icons/Purchase Order`
- **States:** default only
- **Dependencies:** `Icons/Purchase Order`

#### Mobile/Data Display/Status Chip

**Purpose and usage:** Animal status with an optional second fact.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4150](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4150)
- **React:** `MobileStatusChip` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Status` = Active, Sold
- **Properties:**
  - `Detail` (text), default `Reference`
  - `Show detail` (true/false), default `true`
- **States:** Active, Sold (`Status`)
- **Dependencies:** none

#### Mobile/Data Display/Ear Tag

**Purpose and usage:** Animal tag. The icon colour follows the real ear tag colour.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4186](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4186)
- **React:** `MobileEarTag` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `EAR-1234567`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`

#### Mobile/Data Display/Count Chip

**Purpose and usage:** More items than fit in the row.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4224](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4224)
- **React:** `MobileCountChip` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Tone` = Green, Light
- **Properties:**
  - `Label` (text), default `+13`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`

#### Mobile/Data Display/Section Header

**Purpose and usage:** Title above a group of cards, with an optional link.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4263](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4263)
- **React:** `MobileSectionHeader` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Section title`
  - `Show link` (true/false), default `true`
- **States:** default only
- **Dependencies:** `Mobile/Actions/Text Link`

#### Mobile/Data Display/Animal Card

**Purpose and usage:** Animal in the cattle list. The check shows while selecting.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4378](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4378)
- **React:** `MobileAnimalCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Selected` = None, No, Yes
- **Properties:**
  - `Tag number` (text), default `2839123247654327`
- **States:** None, No, Yes (`Selected`)
- **Dependencies:** `Icons/Tag Filled`, `Mobile/Data Display/Info Chip`, `Icons/Calving`, `Mobile/Data Display/Status Chip`, `Mobile/Forms/Selection Check`, `Icons/Tick`

#### Mobile/Data Display/Location Card

**Purpose and usage:** Pasture, paddock or storage with its capacity.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4433](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4433)
- **React:** `MobileLocationCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Name` (text), default `North field`
  - `Capacity` (text), default `138/200`
- **States:** default only
- **Dependencies:** `Icons/Locations`, `Mobile/Data Display/Info Chip`, `Icons/Purchase Order`

#### Mobile/Data Display/Group Card

**Purpose and usage:** Animal group in the group list.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4471](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4471)
- **React:** `MobileGroupCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Name` (text), default `Fresh Group`
  - `Initials` (text), default `FG`
  - `Animal count` (text), default `120 Animals`
- **States:** default only
- **Dependencies:** none

#### Mobile/Data Display/Plan Card

**Purpose and usage:** Animal plan in the planner list.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4511](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4511)
- **React:** `MobilePlanCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Name` (text), default `Cow Plan`
  - `Animal count` (text), default `20`
- **States:** default only
- **Dependencies:** `Icons/Menus Planner`

#### Mobile/Data Display/Finance Card

**Purpose and usage:** Income or expense in the finance history.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4654](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4654)
- **React:** `MobileFinanceCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Type` = Income, Expense; `Selected` = No, Yes
- **Properties:** none
- **States:** No, Yes (`Selected`)
- **Dependencies:** `Icons/Finances`, `Mobile/Data Display/Info Chip`, `Icons/Income`, `Icons/Scheduler`, `Mobile/Forms/Selection Check`, `Icons/Tick`, `Icons/Expense`

#### Mobile/Data Display/List Row

**Purpose and usage:** Setting value. Built-in values are locked, your own values have a menu.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4700](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4700)
- **React:** `MobileListRow` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Type` = Locked, Editable
- **Properties:** none
- **States:** default only
- **Dependencies:** `Icons/More`

#### Mobile/Data Display/Action Card

**Purpose and usage:** Explains one action and starts it.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49037:4742](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49037-4742)
- **React:** `MobileActionCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Upload EID File`
  - `Description` (text), default `Upload a CSV or XLSX file to import EID tags (max size 50 MB)`
  - `Icon` (icon or component swap), default `Icons/Media Library`
- **States:** default only
- **Dependencies:** `Icons/Media Library`, `Mobile/Actions/Button`

#### Mobile/Data Display/Tracker Tile

**Purpose and usage:** Count of animals that need an activity.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4243](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4243)
- **React:** `MobileTrackerTile` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Tint` = Blue, Purple, Pink, Yellow
- **Properties:**
  - `Value` (text), default `20`
  - `Label` (text), default `Pregnancy check required`
- **States:** default only
- **Dependencies:** `Icons/Weaning`, `Icons/Castration`, `Icons/Pregnancy Check`, `Icons/Activities`

#### Mobile/Data Display/Stat Card

**Purpose and usage:** Herd breakdown. Swap the icon for each animal type.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4283](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4283)
- **React:** `MobileStatCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Value` (text), default `120`
  - `Label` (text), default `Cows`
  - `Icon` (icon or component swap), default `Icons/Cow`
- **States:** default only
- **Dependencies:** `Icons/Cow`

#### Mobile/Data Display/Task Count

**Purpose and usage:** Scheduled tasks for a period.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4316](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4316)
- **React:** `MobileTaskCount` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Period` (text), default `TODAY`
  - `Count` (text), default `4 tasks`
- **States:** default only
- **Dependencies:** none

#### Mobile/Data Display/Due Counts

**Purpose and usage:** Cows ready for calving, by how soon.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4370](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4370)
- **React:** `MobileDueCounts` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Number 1` (text), default `04`
  - `Number 2` (text), default `04`
  - `Number 3` (text), default `04`
- **States:** default only
- **Dependencies:** none

#### Mobile/Data Display/Activity Card

**Purpose and usage:** Activity inside an event. Ear Tags is used while editing, Animals while viewing.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4444](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4444)
- **React:** `MobileActivityCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Content` = Ear Tags, Animals
- **Properties:**
  - `Title` (text), default `Breeding`
  - `Description` (text), default `Record production details in Cattlytics to track breeding.`
  - `Icon` (icon or component swap), default `Icons/Feed Plan`
- **States:** default only
- **Dependencies:** `Icons/Feed Plan`, `Icons/Delete`, `Icons/Edit Line`, `Mobile/Data Display/Ear Tag`, `Icons/Tag Filled`, `Icons/Lots`, `Icons/Down Caret`

#### Mobile/Data Display/History Entry

**Purpose and usage:** One activity inside a month.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4486](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4486)
- **React:** `MobileHistoryEntry` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Day` (text), default `23`
  - `Weekday` (text), default `Sun`
  - `Title` (text), default `Pasture Movement`
  - `Line 1` (text), default `Moved to: North field`
  - `Line 2` (text), default `Animal count: 20`
- **States:** default only
- **Dependencies:** `Icons/Right Caret`

#### Mobile/Data Display/History Month

**Purpose and usage:** Activities grouped by month.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4545](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4545)
- **React:** `MobileHistoryMonth` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Open` = No, Yes
- **Properties:**
  - `Month` (text), default `October 2021`
  - `Count` (text), default `3 Activities`
- **States:** No, Yes (`Open`)
- **Dependencies:** `Icons/Plus`, `Mobile/Data Display/History Entry`, `Icons/Right Caret`

#### Mobile/Data Display/Notification Item

**Purpose and usage:** Unread items are tinted with a bold title.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49040:4597](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49040-4597)
- **React:** `MobileNotificationItem` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `State` = Unread, Read
- **Properties:**
  - `Title` (text), default `Calving Reminder`
  - `Time` (text), default `6 h`
  - `Message` (text), default `Prepare for the upcoming breeding activity. Act now for a smooth and successful calving process.`
- **States:** Unread, Read (`State`)
- **Dependencies:** `Mobile/Data Display/Ear Tag`, `Icons/Tag Filled`

#### Mobile/Data Display/Detail Card

**Purpose and usage:** Details of a location or a profile.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4308](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4308)
- **React:** `MobileDetailCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Mobile/Data Display/Detail Row`

#### Mobile/Data Display/Finance Summary

**Purpose and usage:** Income, expense and total.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4407](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4407)
- **React:** `MobileFinanceSummary` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:** none
- **States:** default only
- **Dependencies:** `Mobile/Data Display/Summary Line`

#### Mobile/Data Display/Calving Record

**Purpose and usage:** One calving. Cards scroll sideways.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4456](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4456)
- **React:** `MobileCalvingRecord` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Date` (text), default `Jan 26, 2025`
  - `Calf ID` (text), default `EAR-123456`
  - `Sire ID` (text), default `EAR-45678`
  - `Calving Ease` (text), default `Easy`
- **States:** default only
- **Dependencies:** `Icons/Tag Filled`

#### Mobile/Data Display/Detail Row

**Purpose and usage:** Label and value.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4262](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4262)
- **React:** `MobileDetailRow` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `Label:`
  - `Value` (text), default `Value`
- **States:** default only
- **Dependencies:** none

#### Mobile/Data Display/Summary Line

**Purpose and usage:** Line in the finance summary.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4346](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4346)
- **React:** `MobileSummaryLine` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Type` = Heading, Item
- **Properties:**
  - `Label` (text), default `Label`
  - `Amount` (text), default `$200`
- **States:** default only
- **Dependencies:** none

#### Mobile/Data Display/Current Plan

**Purpose and usage:** Plan on the profile screen.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4499](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4499)
- **React:** `MobileCurrentPlan` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Price` (text), default `$11.99`
  - `Animals` (text), default `20-99 Animals`
  - `Due` (text), default `Due on: 2 March 2024`
- **States:** default only
- **Dependencies:** `Mobile/Actions/Button`

#### Mobile/Data Display/Subscription Card

**Purpose and usage:** Active subscription with its renewal note.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4543](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4543)
- **React:** `MobileSubscriptionCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Plan` (text), default `Monthly Plan`
  - `Price` (text), default `$11.99`
  - `Animals` (text), default `20-99 Animals`
  - `Due` (text), default `Payment due on: 2 March 2024`
  - `Note` (text), default `Your plan will automatically renew. You can cancel the subscription anytime.`
- **States:** default only
- **Dependencies:** `Mobile/Actions/Button`

#### Mobile/Data Display/Set-up Step Card

**Purpose and usage:** One step of the first set-up.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4588](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4588)
- **React:** `MobileSetupStepCard` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** none
- **Properties:**
  - `Step` (text), default `STEP 02`
  - `Status` (text), default `In Progress`
  - `Title` (text), default `Pastures`
  - `Description` (text), default `What this step sets up and why it is useful.`
  - `Added` (text), default `02 Pastures Added`
  - `Show added` (true/false), default `true`
- **States:** default only
- **Dependencies:** `Icons/Locations`, `Mobile/Actions/Button`

#### Mobile/Data Display/Calendar Day

**Purpose and usage:** Weekday and date in the activities calendar.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4636](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4636)
- **React:** `MobileCalendarDay` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `State` = Default, Today, Other Month
- **Properties:**
  - `Weekday` (text), default `Mon`
  - `Date` (text), default `12`
- **States:** Default, Today, Other Month (`State`)
- **Dependencies:** none

#### Mobile/Data Display/Calendar Event

**Purpose and usage:** Activity on a calendar day.

- **Category:** Mobile Data Display
- **Figma section:** Mobile, D. Data Display
- **Figma node:** [49041:4678](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49041-4678)
- **React:** `MobileCalendarEvent` in `design-system/src/components/Mobile/DataDisplay.jsx`
- **Variants:** `Type` = Green, Yellow, Pending
- **Properties:**
  - `Label` (text), default `Breeding`
- **States:** default only
- **Dependencies:** none

### Mobile Feedback

#### Mobile/Feedback/Bottom Sheet

**Purpose and usage:** Confirmation at the bottom of the screen.

- **Category:** Mobile Feedback
- **Figma section:** Mobile, E. Feedback and Overlays
- **Figma node:** [49043:4303](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-4303)
- **React:** `MobileBottomSheet` in `design-system/src/components/Mobile/Feedback.jsx`
- **Variants:** none
- **Properties:**
  - `Title` (text), default `Delete Activity`
  - `Message` (text), default `Are you sure you want to delete this activity?`
  - `Show buttons` (true/false), default `true`
- **States:** default only
- **Dependencies:** `Mobile/Actions/Button`, `Mobile/Navigation/Home Indicator`

#### Mobile/Feedback/Assistant Popover

**Purpose and usage:** Opens above the assistant button.

- **Category:** Mobile Feedback
- **Figma section:** Mobile, E. Feedback and Overlays
- **Figma node:** [49043:4458](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-4458)
- **React:** `MobileAssistantPopover` in `design-system/src/components/Mobile/Feedback.jsx`
- **Variants:** none
- **Properties:**
  - `Greeting` (text), default `Hey there,`
  - `Message` (text), default `I can help you with your farm:`
- **States:** default only
- **Dependencies:** `Icons/Close`, `Icons/Tick`, `Mobile/Actions/Button`

#### Mobile/Feedback/Alert Banner

**Purpose and usage:** Urgent message on the dashboard.

- **Category:** Mobile Feedback
- **Figma section:** Mobile, E. Feedback and Overlays
- **Figma node:** [49043:4337](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-4337)
- **React:** `MobileAlertBanner` in `design-system/src/components/Mobile/Feedback.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `OVERDUE CALVING`
- **States:** default only
- **Dependencies:** `Icons/Bell`

#### Mobile/Feedback/Reader Banner

**Purpose and usage:** Shown while no EID reader is connected.

- **Category:** Mobile Feedback
- **Figma section:** Mobile, E. Feedback and Overlays
- **Figma node:** [49043:4371](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-4371)
- **React:** `MobileReaderBanner` in `design-system/src/components/Mobile/Feedback.jsx`
- **Variants:** none
- **Properties:**
  - `Label` (text), default `EID Reader Not Connected`
- **States:** default only
- **Dependencies:** `Mobile/Actions/Button`

#### Mobile/Feedback/Device Banner

**Purpose and usage:** Reader that is in use, with a link to change it.

- **Category:** Mobile Feedback
- **Figma section:** Mobile, E. Feedback and Overlays
- **Figma node:** [49043:4404](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-4404)
- **React:** `MobileDeviceBanner` in `design-system/src/components/Mobile/Feedback.jsx`
- **Variants:** none
- **Properties:**
  - `Device` (text), default `EID Reader`
  - `Action` (text), default `Change device`
- **States:** default only
- **Dependencies:** none

### Mobile States

#### Mobile/States/Empty Card

**Purpose and usage:** Shown in place of a list that has no items.

- **Category:** Mobile States
- **Figma section:** Mobile, F. UI States
- **Figma node:** [49043:4892](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-4892)
- **React:** `MobileEmptyCard` in `design-system/src/components/Mobile/States.jsx`
- **Variants:** `Content` = Activities, Schedule, Cattle
- **Properties:** none
- **States:** default only
- **Note:** its pictures use the original product icon set, called `Icons`, on the Component structure page. That set is not part of this library.
- **Dependencies:** `Icons`, `Mobile/Actions/Button`

#### Mobile/States/Importing

**Purpose and usage:** Shown while a file is being imported.

- **Category:** Mobile States
- **Figma section:** Mobile, F. UI States
- **Figma node:** [49043:5108](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49043-5108)
- **React:** `MobileImporting` in `design-system/src/components/Mobile/States.jsx`
- **Variants:** none
- **Properties:**
  - `Message` (text), default `Please wait while your file is imported.`
  - `Status` (text), default `Importing...`
- **States:** default only
- **Dependencies:** `States/Spinner/Default`

### Icons

All icons are under Web, in section A. Foundations. Mobile components use them too. Every icon is a single component with no variants. Swap one in through the `Icon` property of a component. Some icons were renamed to match the side menu, so their former names are listed. `Icons/Contact Us` is now the envelope, and the headset is `Icons/Headset`.

| Icon | Former name | Node |
|---|---|---|
| `Icons/Accessibility` |  | [49060:4336](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49060-4336) |
| `Icons/Activities` |  | [48926:191437](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191437) |
| `Icons/Add Structure` |  | [48926:191441](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191441) |
| `Icons/Age` |  | [48926:191449](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191449) |
| `Icons/Alarm` |  | [48926:191690](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191690) |
| `Icons/All Cattle` |  | [48926:191453](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191453) |
| `Icons/Analytics` |  | [48961:3736](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3736) |
| `Icons/Arrow Down` |  | [48926:191936](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191936) |
| `Icons/Back` |  | [48926:191461](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191461) |
| `Icons/Barn` |  | [49080:4891](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49080-4891) |
| `Icons/Bell` |  | [48927:2797](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2797) |
| `Icons/Bell Filled` |  | [48927:2801](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2801) |
| `Icons/Breeding Soundness Exam` |  | [48926:191339](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191339) |
| `Icons/Building` |  | [48926:191469](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191469) |
| `Icons/Calving` |  | [48926:191481](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191481) |
| `Icons/Camera` |  | [48926:191492](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191492) |
| `Icons/Cards` |  | [48927:2827](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2827) |
| `Icons/Caret Small` |  | [48926:191911](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191911) |
| `Icons/Castration` |  | [48926:191496](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191496) |
| `Icons/Cattle` | `Icons/Add Group` | [48926:191445](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191445) |
| `Icons/Cattle Counting` |  | [48961:3732](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3732) |
| `Icons/Change` |  | [48926:191503](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191503) |
| `Icons/Chart Pie` |  | [48927:2819](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2819) |
| `Icons/Clock` |  | [48926:191355](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191355) |
| `Icons/Close` |  | [48926:191507](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191507) |
| `Icons/Collapse` |  | [48927:2811](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2811) |
| `Icons/Contact Us` | `Icons/Email` | [48926:191552](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191552) |
| `Icons/Cow` |  | [48926:191512](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191512) |
| `Icons/Credit Card` |  | [49012:3935](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49012-3935) |
| `Icons/Dashboard` |  | [48926:191517](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191517) |
| `Icons/Dead Animal` |  | [48926:191365](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191365) |
| `Icons/Delete` |  | [48926:191521](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191521) |
| `Icons/Down Caret` |  | [48926:191525](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191525) |
| `Icons/Down Chevron` |  | [48926:191530](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191530) |
| `Icons/Download` |  | [48926:191534](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191534) |
| `Icons/Draw` |  | [48926:191538](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191538) |
| `Icons/Dropdown Configuration` |  | [48961:3752](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3752) |
| `Icons/Eartag Reader` |  | [48926:191542](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191542) |
| `Icons/Edit` |  | [48926:191546](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191546) |
| `Icons/Edit Line` |  | [48926:191668](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191668) |
| `Icons/Excel` |  | [48926:191556](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191556) |
| `Icons/Expand` |  | [48926:191560](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191560) |
| `Icons/Expense` |  | [48926:191564](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191564) |
| `Icons/Eye Closed` |  | [48926:191572](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191572) |
| `Icons/Eye Open` |  | [48926:191576](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191576) |
| `Icons/Facebook` |  | [48926:191682](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191682) |
| `Icons/Feed Call` |  | [48961:3771](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3771) |
| `Icons/Feed Lot` |  | [48926:191580](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191580) |
| `Icons/Feed Plan` | `Icons/Breeding` | [48926:191465](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191465) |
| `Icons/Feeder Heifer` |  | [48926:191584](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191584) |
| `Icons/Feeding Data` |  | [48961:3740](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3740) |
| `Icons/Feeding Shed` |  | [48926:191590](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191590) |
| `Icons/Filter` |  | [48926:191594](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191594) |
| `Icons/Filter Applied` |  | [48926:191598](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191598) |
| `Icons/Finance Management` |  | [48926:191603](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191603) |
| `Icons/Finances` | `Icons/Expense Management` | [48926:191568](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191568) |
| `Icons/Gallery Library` |  | [48926:191607](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191607) |
| `Icons/Gate` |  | [48926:191611](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191611) |
| `Icons/Grid View` |  | [48976:3776](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48976-3776) |
| `Icons/Groups` |  | [48961:3728](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3728) |
| `Icons/Headset` | `Icons/Contact Us` | [48926:191361](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191361) |
| `Icons/Help` |  | [48926:191923](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191923) |
| `Icons/Help Outline` |  | [49060:4347](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49060-4347) |
| `Icons/History` |  | [48926:191370](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191370) |
| `Icons/Home` |  | [49012:3925](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49012-3925) |
| `Icons/Image` |  | [48926:191615](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191615) |
| `Icons/Income` |  | [48926:191619](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191619) |
| `Icons/Ineligible` |  | [48926:191623](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191623) |
| `Icons/Info` |  | [48926:191627](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191627) |
| `Icons/Ingestion Monitoring` |  | [48961:3796](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3796) |
| `Icons/Instagram` |  | [48926:191686](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191686) |
| `Icons/Inventory` |  | [48926:191631](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191631) |
| `Icons/Key` |  | [48926:191674](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191674) |
| `Icons/Knowledge Base` |  | [48926:191374](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191374) |
| `Icons/Left Caret` |  | [48926:191635](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191635) |
| `Icons/List` |  | [48927:2831](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2831) |
| `Icons/Loading` |  | [48926:191639](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191639) |
| `Icons/Locations` | `Icons/Pasture Movement` | [48926:191727](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191727) |
| `Icons/Lock` |  | [48926:191378](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191378) |
| `Icons/Logout` |  | [48926:191382](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191382) |
| `Icons/Lots` | `Icons/Bull` | [48926:191473](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191473) |
| `Icons/Mating` |  | [48926:191643](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191643) |
| `Icons/Media Library` | `Icons/Upload` | [48926:191419](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191419) |
| `Icons/Menu` |  | [48926:191647](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191647) |
| `Icons/Menus Planner` | `Icons/Task` | [48926:191836](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191836) |
| `Icons/Microphone` |  | [48926:191919](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191919) |
| `Icons/Minus` |  | [48926:191651](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191651) |
| `Icons/More` |  | [48926:191656](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191656) |
| `Icons/Move` |  | [48926:191664](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191664) |
| `Icons/Notification Option` |  | [48926:191698](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191698) |
| `Icons/Observation` |  | [48926:191705](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191705) |
| `Icons/Observation Activity` |  | [48926:191712](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191712) |
| `Icons/PDF` |  | [48926:191745](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191745) |
| `Icons/Password` |  | [48926:191718](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191718) |
| `Icons/Pasture Maintenance` |  | [48926:191723](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191723) |
| `Icons/Pens` |  | [48926:191749](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191749) |
| `Icons/Phone` |  | [49066:4367](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49066-4367) |
| `Icons/Plus` |  | [48926:191754](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191754) |
| `Icons/Preference` |  | [48926:191760](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191760) |
| `Icons/Pregnancy Check` |  | [48926:191764](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191764) |
| `Icons/Pregnant Cows` |  | [48926:191768](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191768) |
| `Icons/Promote Bull` |  | [48926:191386](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191386) |
| `Icons/Promote Cow` |  | [48926:191391](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191391) |
| `Icons/Protocols` |  | [48961:3756](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3756) |
| `Icons/Purchase Order` | `Icons/Area` | [48926:191457](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191457) |
| `Icons/Rainfall` |  | [48926:191772](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191772) |
| `Icons/Ranch Management` |  | [48926:191395](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191395) |
| `Icons/Ration` |  | [48926:191776](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191776) |
| `Icons/Record Heat` |  | [48926:191780](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191780) |
| `Icons/Record Milking` |  | [48926:191399](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191399) |
| `Icons/Reference Animals` |  | [48926:191784](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191784) |
| `Icons/Replacement Heifer` |  | [48926:191792](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191792) |
| `Icons/Reports` | `Icons/Report` | [48926:191403](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191403) |
| `Icons/Right Caret` |  | [48926:191796](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191796) |
| `Icons/Sale` |  | [48926:191800](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191800) |
| `Icons/Save` |  | [48926:191804](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191804) |
| `Icons/Scales` | `Icons/New Treatment` | [48926:191694](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191694) |
| `Icons/Scheduler` | `Icons/Calendar` | [48926:191477](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191477) |
| `Icons/Search` |  | [48926:191808](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191808) |
| `Icons/Semen Collection` |  | [48926:191812](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191812) |
| `Icons/Send` |  | [48926:191941](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191941) |
| `Icons/Set to Reference` |  | [48926:191414](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191414) |
| `Icons/Settings` |  | [48926:191816](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191816) |
| `Icons/Shipping` |  | [48961:3748](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3748) |
| `Icons/Sort` |  | [48931:2797](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48931-2797) |
| `Icons/Sort Ascending` |  | [48927:2835](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2835) |
| `Icons/Steer` |  | [48926:191820](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191820) |
| `Icons/Subscription` |  | [48926:191824](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191824) |
| `Icons/Table` |  | [48927:2815](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48927-2815) |
| `Icons/Tag` |  | [48926:191828](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191828) |
| `Icons/Tag Filled` |  | [48926:191832](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191832) |
| `Icons/Terms of Use` |  | [48926:191840](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191840) |
| `Icons/Tick` |  | [48926:191844](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191844) |
| `Icons/Transfer` |  | [48926:191848](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191848) |
| `Icons/Unlock` |  | [48926:191852](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191852) |
| `Icons/Up Caret` |  | [48926:191856](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191856) |
| `Icons/User` |  | [48926:191860](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191860) |
| `Icons/Users` | `Icons/User Management` | [48926:191423](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191423) |
| `Icons/Video` |  | [49060:4357](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=49060-4357) |
| `Icons/Warning` |  | [48926:191930](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191930) |
| `Icons/Weaning` |  | [48926:191864](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191864) |
| `Icons/Weight Data` |  | [48961:3744](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48961-3744) |
| `Icons/Weight Measurement` |  | [48926:191868](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191868) |
| `Icons/Yearling` |  | [48926:191431](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191431) |
| `Icons/Youtube` |  | [48926:191678](https://www.figma.com/design/dGDF7YqSMsGtqLKsme3BTn/Cattlytics-Main?node-id=48926-191678) |

## Styles

Use these existing styles. Don't add new ones.

### Colours

| Style | Values |
|---|---|
| `Primary/primary-*` | 900 `#0E5736`, 800 `#14774A`, 700 `#188856`, 600 `#1F9A63`, 500 `#25A96D`, 400 `#4DB682`, 300 `#6EC297`, 200 `#99D3B4`, 100 `#C1E4D1`, 50 `#E5F4EC` |
| `Secondary/secondary-*` | 900 `#EF7424`, 800 `#F1902C`, 700 `#F2A02F`, 600 `#F4B133`, 500 `#F5BE38`, 400 `#F7C744`, 300 `#F8D25F`, 200 `#FADE8B`, 100 `#FCEBB8`, 50 `#FEF7E3` |
| `Tertiary/tertiary-*` | 900 `#443DC3`, 800 `#4561E4`, 700 `#4474F7`, 600 `#4287FF`, 500 `#3D97FF`, 400 `#4CA7FF`, 300 `#69B8FF`, 200 `#95CCFF`, 100 `#BFDFFF`, 50 `#E4F3FF` |
| `Black/black-*` | 900 `#1B1C1E`, 800 `#3B3C3F`, 700 `#5A5B5D`, 600 `#6E6F71`, 500 `#96979A`, 400 `#B6B7B9`, 300 `#D9DADD`, 200 `#E9EAED`, 100 `#F2F3F6`, 50 `#F8F9FC` |
| `white` | `#FFFFFF` |

Some product colours have no style, such as the page tint `#EFF4FA`, destructive red `#EF2424` and field error `#FF4D4F`. The full list is in section A of the Figma page. Use the values as they are.

### Typography

The typeface is Rubik. Sizes are font size/line height in pixels.

| Style | Weight | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| `h/h1` to `h/h5` | Regular | 30/40 | 24/40 | 20/32 | 17/32 | 16/24 |
| `h-med/h1-med` to `h-med/h5-med` | Medium | 30/40 | 24/32 | 20/32 | 17/24 | 16/24 |
| `p/p1` to `p/p5` | Regular | 15/32 | 14/32 | 13/24 | 12/24 | 11/24 |
| `p-med/p1-med` to `p-med/p5-med` | Medium | 15/32 | 14/32 | 13/24 | 12/24 | 11/24 |

Spacing, radii, borders and shadows have no Figma styles. Section A of the Figma page lists the values used in the product.

## Known gaps

These are not in the library. Don't invent them. Ask before designing one.

- Expanded, focused and results views for search
- Hover and loading states for `Actions/Button`
- Hover, disabled and nested states for `Navigation/Sidebar/Item`
- Disabled and error states for checkbox, radio and toggle
- Calendar event popover, which exists in the product screens but hasn't been added to the library

## Property names to watch

These differ between components. They were left as they are, so that existing instances keep working.

- `Navigation/Page Header` has both a variant and a text property called `Title`. The variant key is `Title`, and the text key has a suffix.
- Expanded and collapsed is `State` on `Navigation/Sidebar`, `Layout` on `Navigation/Sidebar/Item` and `Expanded` on `Data Display/History Row`.
- The chosen option is `Selected`, `Checked`, `On`, `State=Selected`, `State=Active` or `State=Current`, depending on the component.
- `Data Display/Tag` has fixed text for each type and no text property.
