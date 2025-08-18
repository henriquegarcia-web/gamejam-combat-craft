import { useState } from 'react'
import { useAuth } from '@/contexts/AuthProvider'
import { playersService } from '@/utils/services/users'
import * as S from './styles'
import { GiBigGear, GiExitDoor, GiTrashCan } from 'react-icons/gi'
import { toast } from 'react-toastify'

interface IGameSettings {}

const GameSettings = ({}: IGameSettings) => {
  const { logout, playerProfile } = useAuth()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleDeleteAccount = async () => {
    if (!playerProfile) return

    if (
      window.confirm(
        'Are you sure you want to delete your account? This action cannot be undone.'
      )
    ) {
      try {
        await playersService.deletePlayer(playerProfile.id)
        toast.success('Account deleted successfully!')
        logout()
      } catch (error) {
        toast.error('Error deleting account. Please try again.')
      }
    }
  }

  const openModal = () => setIsModalOpen(true)
  const closeModal = () => setIsModalOpen(false)

  return (
    <>
      <S.SettingsBar>
        <S.SettingsButton onClick={openModal}>
          <GiBigGear />
        </S.SettingsButton>
        <S.SettingsButton $danger onClick={logout}>
          <GiExitDoor />
        </S.SettingsButton>
      </S.SettingsBar>
      {isModalOpen && (
        <S.ModalOverlay onClick={closeModal}>
          <S.ModalContent
            $url="/assets/panel_brown_dark_corners_b.png"
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
          >
            <S.ModalHeader>
              <h2>Settings</h2>
              <S.CloseButton onClick={closeModal}>X</S.CloseButton>
            </S.ModalHeader>
            <S.ModalBody>
              <S.Section>
                <h3>Credits</h3>
                <S.CreditsList>
                  <S.CreditItem>
                    <strong>Assets:</strong> Kenney (https://kenney.nl/)
                  </S.CreditItem>
                  <S.CreditItem>
                    <strong>Vibe Coding & Image Generation:</strong> Cursor,
                    Gemini, and ChatGPT
                  </S.CreditItem>
                  <S.CreditItem>
                    <strong>Special Thanks:</strong> Playful.ai (Game Jam
                    organizer)
                  </S.CreditItem>
                  <S.CreditItem>
                    <strong>Dedication:</strong> My girlfriend M. Cicera, for
                    her support and motivation
                  </S.CreditItem>
                </S.CreditsList>
              </S.Section>
              <S.Section>
                <h3>Account</h3>
                <S.DeleteAccountButton onClick={handleDeleteAccount}>
                  <GiTrashCan /> Delete Account
                </S.DeleteAccountButton>
              </S.Section>
            </S.ModalBody>
          </S.ModalContent>
        </S.ModalOverlay>
      )}
    </>
  )
}

export default GameSettings
