import React from 'react';

import { X } from 'lucide-react';

import { slack_icon } from '@/assets/icons';
import Image from '@/components/customs/Image';
import Modal from '@/components/customs/Modal';
import { Button } from '@/components/ui/button';
import { useNewSquadModalStore } from '@/store/state/new-squad-modal';

export const DialogNewSquad = () => {
  const {isOpen,setIsOpen} = useNewSquadModalStore()
  function handleNavigate(type: "slack" | "manual") {
    if (type === "slack") {
      window.location.href = 'https://slack.com/workspace-signin';
    } else if (type === "manual") {
      window.location.href = '/squads/new';
    }
  }
  return (
    <Modal showHeader={false} showCloseButton={false} className='!max-w-[418px] bg-white dark:bg-popover p-0 overflow-hidden border-none' isOpen={isOpen} onClose={() => setIsOpen(false)}>
      <div className="relative  overflow-hidden z-[2] p-6">
          {/* Close button */}
          <Button
            size="icon"
            onClick={() => setIsOpen(false)}
            className="absolute right-8 p-1 top-8 rounded-[30%] bg-black text-white hover:!bg-gray-800 hover:!text-white z-[3] dark:bg-white dark:!text-black dark:hover:!bg-gray-100"
          >
            <X className="h-4 w-4" />
          </Button>

          {/* Avatar grid with gradient background */}
          <Image
          src="https://media.daily.dev/image/upload/s--POqnH7nQ--/f_auto/v1722253758/Create_new_Squad_xe4jvz"
          alt="Avatar Grid"
          
          className="w-full h-auto rounded-lg"
        />

          {/* Content */}
          <div className="text-center flex flex-col mt-4 gap-4">
            <h2 className="text-2xl font-bold">Create new Squad</h2>
            <p className="text-gray-600">
              Create a group where you can learn and interact with other developers around topics that matter
            </p>

            {/* Slack button */}
            <Button onClick={() => handleNavigate("slack")} variant="default" className="h-10 text-base !font-medium w-full flex items-center gap-1 bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-100">
              <Image
                src={slack_icon.src}
                alt="Slack logo"
                className="mr-2 !size-6"
              />
              Quick start with Slack
            </Button>
            <p className="text-gray-500 text-sm">Keep your team updated with the latest posts</p>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="h-px bg-gray-200 flex-1"></div>
              <span className="text-gray-500 text-sm">or</span>
              <div className="h-px bg-gray-200 flex-1"></div>
            </div>


            {/* Create manually button */}
            <Button onClick={() => handleNavigate("manual")} variant="default" className="h-10 cursor-pointer text-base !font-medium w-full bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-100">
              Create manually
            </Button>
          </div>
        </div>
    </Modal>
  )
}
