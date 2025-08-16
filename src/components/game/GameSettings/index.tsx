import { useAuth } from '@/contexts/AuthProvider'
import * as S from './styles'
import { GiBigGear, GiExitDoor } from 'react-icons/gi'

interface IGameSettings {}

const GameSettings = ({}: IGameSettings) => {
  const { logout } = useAuth()

  return (
    <>
      <S.SettingsBar>
        <S.SettingsButton>
          <GiBigGear />
        </S.SettingsButton>
        <S.SettingsButton $danger onClick={logout}>
          <GiExitDoor />
        </S.SettingsButton>
      </S.SettingsBar>
    </>
  )
}

export default GameSettings
