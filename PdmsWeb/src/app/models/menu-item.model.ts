import {
  LucideDatabase,
  LucideHouse,
  LucideInfo,
  LucideRocket,
  type LucideIconData
} from '@lucide/angular';

export interface MenuChild {
  label: string;
  route: string;
}

export interface MenuItem {
  key: string;
  icon: LucideIconData;
  label: string;
  route?: string;
  children?: MenuChild[];
}

export const MENU_ITEMS: MenuItem[] = [
  { key: 'dashboard', icon: LucideHouse.icon, label: '首頁', route: '/dashboard' },
  {
    key: 'settings',
    icon: LucideDatabase.icon,
    label: '基本資料設定',
    children: [
      { label: '帳號設定管理', route: '/settings/accounts' },
      { label: '產品設定管理', route: '/settings/products' },
      { label: '佈署標的設定管理', route: '/settings/targets' }
    ]
  },
  {
    key: 'build-deploy',
    icon: LucideRocket.icon,
    label: '程式碼建置佈署',
    children: [
      { label: 'pipeline 建立管理', route: '/build-deploy/pipelines' },
      { label: 'deployment 建立管理', route: '/build-deploy/deployments' }
    ]
  },
  { key: 'about', icon: LucideInfo.icon, label: '關於', route: '/about' }
];
