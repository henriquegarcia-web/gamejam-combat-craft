import {
  ref,
  set,
  update,
  remove,
  get,
  push,
  onValue,
  Unsubscribe
} from 'firebase/database'

import {
  db,
  IPlayer,
  IBasePlayerProfile,
  PlayerRoleType,
  PlayerStatusType,
  PlayerClassType,
  IPlayerStats,
  IPlayerInventory,
  IPlayerEquipment,
  PlayerLoginSchemaType,
  PlayerRegisterSchemaType
} from '@/utils'

import { USERS_COLLECTION } from './collections'
import { validatorsService } from './validators'

// Coleção principal no RTDB

export const usersService = {
  listenToAllUsers(callback: (users: IPlayer[]) => void): Unsubscribe {
    const usersRef = ref(db, USERS_COLLECTION)
    return onValue(usersRef, (snapshot) => {
      const players: IPlayer[] = []
      if (snapshot.exists()) {
        const data = snapshot.val()
        for (const id in data) {
          players.push({ id, ...data[id] })
        }
      }
      callback(players)
    })
  },

  async getUserById(userId: string): Promise<IPlayer | null> {
    const userRef = ref(db, `${USERS_COLLECTION}/${userId}`)
    const snapshot = await get(userRef)
    if (snapshot.exists()) {
      return { id: snapshot.key!, ...snapshot.val() } as IPlayer
    }
    return null
  },

  async registerUser(data: PlayerRegisterSchemaType): Promise<IPlayer | null> {
    const isNicknameInUse = await validatorsService.isUsernameInUse(
      data.username
    )
    if (isNicknameInUse) return null

    const newUserRef = push(ref(db, USERS_COLLECTION))
    const now = Date.now()

    // Perfil inicial
    const profile: IBasePlayerProfile = {
      nickname: data.username,
      avatar: null,
      experience: 0,
      role: PlayerRoleType.PLAYER,
      status: PlayerStatusType.ACTIVE,
      class: PlayerClassType.WARRIOR,
      createdAt: now,
      updatedAt: now
    }

    // Status iniciais
    const stats: IPlayerStats = {
      health: 100,
      agility: 5,
      luck: 1,
      attack: 10,
      defense: 5
    }

    // Inventário e equipamentos iniciais
    const inventory: IPlayerInventory = {
      items: [],
      gold: 0,
      diamond: 0
    }
    const equipment: IPlayerEquipment = {
      weapon: null,
      armor: null,
      amulet: null
    }

    const newUser: IPlayer = {
      id: newUserRef.key!,
      profile,
      stats,
      inventory,
      equipment,
      achievements: [],
      password: data.password // ⚠️ Em produção, use hash!
    } as IPlayer & { password: string }

    await set(newUserRef, newUser)
    return newUser
  },

  async loginUser(data: PlayerLoginSchemaType): Promise<IPlayer | null> {
    const usersRef = ref(db, USERS_COLLECTION)
    const snapshot = await get(usersRef)
    if (snapshot.exists()) {
      const users = snapshot.val()
      for (const id in users) {
        if (
          users[id].profile.nickname === data.username &&
          users[id].password === data.password
        ) {
          return { id, ...users[id] } as IPlayer
        }
      }
    }
    return null
  },

  async updateUser(userId: string, data: Partial<IPlayer>): Promise<void> {
    const userRef = ref(db, `${USERS_COLLECTION}/${userId}`)
    await update(userRef, data)
  },

  async deleteUser(userId: string): Promise<void> {
    const userRef = ref(db, `${USERS_COLLECTION}/${userId}`)
    await remove(userRef)
  }
}
