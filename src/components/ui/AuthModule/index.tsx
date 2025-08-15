import * as S from './styles'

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
        <S.AuthContainer url="/assets/panel_brown_dark_corners_a.png">
          <S.AuthHeader url="/assets/hexagon_grey.png">
            Combat <GiSwordSpade /> <b>Craft</b>
          </S.AuthHeader>
          <S.AuthContent>{children}</S.AuthContent>
        </S.AuthContainer>
      </S.AuthWrapper>
    </S.AuthModule>
  )
}

export default AuthModule
