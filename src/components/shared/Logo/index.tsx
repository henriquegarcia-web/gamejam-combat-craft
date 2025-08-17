import * as S from './styles'

export type LogoSize = 'sm' | 'md' | 'lg'

interface ILogo {
  size?: LogoSize
}

const Logo = ({ size = 'md' }: ILogo) => {
  return (
    <S.Logo size={size}>
      <img src="/main_logo.png" alt="" />
    </S.Logo>
  )
}

export default Logo
