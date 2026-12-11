import { createIcon } from './Icon';
import bell from './glyphs/bell';
import calendar from './glyphs/calendar';
import check from './glyphs/check';
import chevronDown from './glyphs/chevron-down';
import chevronLeft from './glyphs/chevron-left';
import chevronRight from './glyphs/chevron-right';
import chevronUp from './glyphs/chevron-up';
import clock from './glyphs/clock';
import close from './glyphs/close';
import dice from './glyphs/dice';
import error from './glyphs/error';
import external from './glyphs/external';
import eye from './glyphs/eye';
import grip from './glyphs/grip';
import home from './glyphs/home';
import info from './glyphs/info';
import link from './glyphs/link';
import lock from './glyphs/lock';
import menu from './glyphs/menu';
import minus from './glyphs/minus';
import monitor from './glyphs/monitor';
import moon from './glyphs/moon';
import reset from './glyphs/reset';
import search from './glyphs/search';
import settings from './glyphs/settings';
import shuffle from './glyphs/shuffle';
import sort from './glyphs/sort';
import success from './glyphs/success';
import sun from './glyphs/sun';
import user from './glyphs/user';
import warning from './glyphs/warning';
import arrowUp from './glyphs/arrow-up';
import arrowDown from './glyphs/arrow-down';
import arrowLeft from './glyphs/arrow-left';
import arrowRight from './glyphs/arrow-right';
import plus from './glyphs/plus';
import download from './glyphs/download';
import copy from './glyphs/copy';
import edit from './glyphs/edit';
import trash from './glyphs/trash';
import filter from './glyphs/filter';
import expand from './glyphs/expand';
import collapse from './glyphs/collapse';
import refresh from './glyphs/refresh';
import bubbles from './glyphs/bubbles';
import pause from './glyphs/pause';
import play from './glyphs/play';

export { Icon, strokeWeight, iconStroke, iconSizes, iconWeights, type IconProps, type IconSize, type IconWeight } from './Icon';
export { hasFilled, type Glyph, type GlyphPart } from './glyph';

export const CheckIcon = createIcon(check);
export const MinusIcon = createIcon(minus);
export const CloseIcon = createIcon(close);
export const MenuIcon = createIcon(menu);
export const ChevronDownIcon = createIcon(chevronDown);
export const ChevronUpIcon = createIcon(chevronUp);
export const ChevronLeftIcon = createIcon(chevronLeft);
export const ChevronRightIcon = createIcon(chevronRight);
export const ExternalIcon = createIcon(external);
export const LinkIcon = createIcon(link);
export const SearchIcon = createIcon(search);
export const SortIcon = createIcon(sort);
export const GripIcon = createIcon(grip);
export const ResetIcon = createIcon(reset);
export const ShuffleIcon = createIcon(shuffle);
export const DiceIcon = createIcon(dice);
export const InfoIcon = createIcon(info);
export const SuccessIcon = createIcon(success);
export const WarningIcon = createIcon(warning);
export const ErrorIcon = createIcon(error);
export const HomeIcon = createIcon(home);
export const CalendarIcon = createIcon(calendar);
export const BellIcon = createIcon(bell);
export const UserIcon = createIcon(user);
export const SettingsIcon = createIcon(settings);
export const ClockIcon = createIcon(clock);
export const LockIcon = createIcon(lock);
export const EyeIcon = createIcon(eye);
export const MonitorIcon = createIcon(monitor);
export const SunIcon = createIcon(sun);
export const MoonIcon = createIcon(moon);
export const ArrowUpIcon = createIcon(arrowUp);
export const ArrowDownIcon = createIcon(arrowDown);
export const ArrowLeftIcon = createIcon(arrowLeft);
export const ArrowRightIcon = createIcon(arrowRight);
export const PlusIcon = createIcon(plus);
export const DownloadIcon = createIcon(download);
export const CopyIcon = createIcon(copy);
export const EditIcon = createIcon(edit);
export const TrashIcon = createIcon(trash);
export const FilterIcon = createIcon(filter);
export const ExpandIcon = createIcon(expand);
export const CollapseIcon = createIcon(collapse);
export const RefreshIcon = createIcon(refresh);
export const BubblesIcon = createIcon(bubbles);
export const PauseIcon = createIcon(pause);
export const PlayIcon = createIcon(play);

/** Every icon, in the order of the Icons page. */
export const iconList = [
  CheckIcon,
  MinusIcon,
  CloseIcon,
  MenuIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ExternalIcon,
  LinkIcon,
  SearchIcon,
  SortIcon,
  GripIcon,
  ResetIcon,
  ShuffleIcon,
  DiceIcon,
  InfoIcon,
  SuccessIcon,
  WarningIcon,
  ErrorIcon,
  HomeIcon,
  CalendarIcon,
  BellIcon,
  UserIcon,
  SettingsIcon,
  ClockIcon,
  LockIcon,
  EyeIcon,
  MonitorIcon,
  SunIcon,
  MoonIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  PlusIcon,
  DownloadIcon,
  CopyIcon,
  EditIcon,
  TrashIcon,
  FilterIcon,
  ExpandIcon,
  CollapseIcon,
  RefreshIcon,
  BubblesIcon,
  PauseIcon,
  PlayIcon,
];
