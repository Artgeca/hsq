import { IconAdjustments, IconLogout } from '@tabler/icons-react';
import Image from 'next/image';
import { Button } from './ui/button';
import AppTooltip from './AppTooltip';

const Header = () => {
  return (
    <div className='container flex justify-between border-stone-300 border-b p-4'>
      <div className='flex items-center gap-1'>
        <Image
          alt='logo'
          src={'/images/Peikko_logo_2.png'}
          width={30}
          height={30}
          style={{ width: 'auto', height: 'auto' }}
        />
        <span className='font-semibold text-2xl'>HSQ beam</span>
      </div>
      <div className='flex gap-2'>
        <AppTooltip title1='Settings' side='bottom'>
          <Button
            size={'icon-lg'}
            className='border border-neutral-400 bg-neutral-100 text-black hover:border-neutral-600 hover:bg-neutral-200'
          >
            <IconAdjustments className='scale-125' />
          </Button>
        </AppTooltip>
        <AppTooltip title1='Log out' side='bottom'>
          <Button
            size={'icon-lg'}
            className='border border-neutral-400 bg-neutral-100 text-black hover:border-neutral-600 hover:bg-neutral-200'
          >
            <IconLogout className='scale-125' />
          </Button>
        </AppTooltip>
      </div>
    </div>
  );
};

export default Header;
