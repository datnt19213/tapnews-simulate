import SettingLayout from '@/features/settings/layout';
import React from 'react';

interface Props {
  children: React.ReactNode
}

const Layout: React.FC<Props> = ({children}) => {
  return (
    <SettingLayout>{children}</SettingLayout>
  )
}

export default Layout