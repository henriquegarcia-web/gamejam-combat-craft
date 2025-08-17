import * as S from './styles'

import { Logo } from '@/components'

interface IAuthModule {
  mode: 'signin' | 'signup'
  children: React.ReactNode
}

import { GiSwordSpade } from 'react-icons/gi'

const AuthModule = ({ mode, children }: IAuthModule) => {
  return (
    <S.AuthModule>
      <S.AuthBackdrop>
        <img src="/backgrounds/bg_auth.png" alt="" />
      </S.AuthBackdrop>
      <S.AuthWrapper>
        <S.AuthContainer $url="/assets/panel_brown_dark_corners_a.png">
          <S.AuthHeader>
            <Logo size="lg" />
          </S.AuthHeader>
          <S.AuthContent>{children}</S.AuthContent>
        </S.AuthContainer>
      </S.AuthWrapper>
    </S.AuthModule>
  )
}

export default AuthModule
