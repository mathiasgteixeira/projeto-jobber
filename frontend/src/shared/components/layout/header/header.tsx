'use client'

import { Bell, Plus, Search } from 'lucide-react'
import { BackButton } from '@/features/services'
import { useRef } from 'react'
import { JobberLogo } from '../logo'
import { LoginButton } from '../login-button'
import { Button, Input } from '@/shared/components/ui'
import { UserDropdownMenu } from '../user-dropdown-menu'
import { SearchSubmitButton } from './search-submit-button'
import { ChatDropdown } from './chat-dropdown'
import { usePathname } from 'next/navigation'

export type AuthState = {
  user: { name: string } | null
  isAuthenticated: boolean
}

export type HeaderProps = {
  auth: AuthState
  onLoginClick: () => void
  onLogoClick?: () => void
  onSearch?: (query: string) => void
  searchQuery?: string
  onCreateService?: () => void
  onMyServices?: () => void
  onAvatarClick?: () => void
  onLogout?: () => void
}

export type UserDropdownMenuProps = {
  user: { name: string } | null
  onAvatarClick?: () => void
  onMyServices?: () => void
  onLogout?: () => void
}

export function Header(props: HeaderProps) {
  const {
    auth,
    onLoginClick,
    onLogoClick,
    onSearch,
    searchQuery = '',
    onCreateService,
    onMyServices,
    onAvatarClick,
    onLogout
  } = props
  const { user, isAuthenticated } = auth

  const pathname = usePathname()

  const searchInputClassName =
    'pr-10 bg-[var(--input-background)] border-border text-foreground'
  const desktopSearchInputRef = useRef<HTMLInputElement | null>(null)
  const mobileSearchInputRef = useRef<HTMLInputElement | null>(null)

  const handleSearchSubmit = (query: string) => {
    onSearch?.(query)
  }

  const isInResumePreview = pathname.includes('/profile/resume/preview')

  if (isInResumePreview) {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center gap-4">
          <div className="[&_button]:mb-0">
            <BackButton />
          </div>
        </div>
      </header>
    )
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center gap-4">
        <div
          className="flex shrink-0 cursor-pointer"
          onClick={onLogoClick}
          onKeyDown={(e) => e.key === 'Enter' && onLogoClick?.()}
          role={onLogoClick ? 'button' : undefined}
          tabIndex={onLogoClick ? 0 : undefined}
          aria-label={onLogoClick ? 'Ir para serviços' : undefined}
        >
          <JobberLogo />
        </div>

        {isAuthenticated && (
          <div className="hidden md:flex flex-1 max-w-xl">
            <div className="relative w-full">
              <Input
                key={`services-search-desktop-${searchQuery}`}
                ref={desktopSearchInputRef}
                type="text"
                placeholder="Buscar serviços..."
                className={searchInputClassName}
                defaultValue={searchQuery}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSearchSubmit(e.currentTarget.value)
                  }
                }}
                aria-label="Buscar serviços"
              />
              <SearchSubmitButton
                onClick={() =>
                  handleSearchSubmit(desktopSearchInputRef.current?.value ?? '')
                }
              />
            </div>
          </div>
        )}

        <div className="hidden md:flex items-center gap-3 ml-auto">
          {isAuthenticated ? (
            <>
              <Button
                onClick={onCreateService}
                className="bg-secondary text-black hover:bg-secondary/90"
              >
                <Plus className="h-4 w-4 mr-2" />
                Criar serviço
              </Button>

              <ChatDropdown />

              <UserDropdownMenu
                user={user}
                onAvatarClick={onAvatarClick}
                onMyServices={onMyServices}
                onLogout={onLogout}
              />
            </>
          ) : (
            <LoginButton onClick={onLoginClick} />
          )}
        </div>

        <div className="flex md:hidden items-center gap-2 ml-auto">
          {isAuthenticated ? (
            <>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full"
                aria-label="Buscar"
              >
                <Search className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full text-black"
                aria-label="Notificações"
              >
                <Bell className="h-5 w-5" />
              </Button>
              <ChatDropdown />
              <UserDropdownMenu
                user={user}
                onAvatarClick={onAvatarClick}
                onMyServices={onMyServices}
                onLogout={onLogout}
              />
            </>
          ) : (
            <LoginButton onClick={onLoginClick} />
          )}
        </div>
      </div>

      {isAuthenticated && (
        <div className="md:hidden px-4 pb-3">
          <div className="relative w-full">
            <Input
              key={`services-search-mobile-${searchQuery}`}
              ref={mobileSearchInputRef}
              type="text"
              placeholder="Buscar serviços..."
              className={searchInputClassName}
              defaultValue={searchQuery}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearchSubmit(e.currentTarget.value)
              }}
              aria-label="Buscar serviços"
            />
            <SearchSubmitButton
              onClick={() =>
                handleSearchSubmit(mobileSearchInputRef.current?.value ?? '')
              }
            />
          </div>
        </div>
      )}
    </header>
  )
}
