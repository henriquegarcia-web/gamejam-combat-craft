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
  IPlayerAttributes,
  IPlayerInventory,
  IPlayerResources,
  PlayerLoginSchemaType,
  PlayerRegisterSchemaType,
  createInitialInventory
} from '@/utils'

import { USERS_COLLECTION } from './collections'
import { validatorsService } from './validators'

const defaultPlayerAvatar =
  'https://firebasestorage.googleapis.com/v0/b/combatcraft-beta.firebasestorage.app/o/Captura%20de%20tela%202025-08-16%20010741.png?alt=media&token=184b5245-39b7-428b-8abf-5e9505f6b835'

export const playersService = {
  listenToAllPlayers(callback: (players: IPlayer[]) => void): Unsubscribe {
    const playersRef = ref(db, USERS_COLLECTION)
    return onValue(playersRef, (snapshot) => {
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

  async getPlayerById(
    userId: string,
    callback: (player: IPlayer | null) => void
  ): Promise<Unsubscribe> {
    const userRef = ref(db, `${USERS_COLLECTION}/${userId}`)
    return onValue(userRef, (snapshot) => {
      if (snapshot.exists()) {
        callback({ id: snapshot.key!, ...snapshot.val() } as IPlayer)
      } else {
        callback(null)
      }
    })
  },

  async registerPlayer(
    data: PlayerRegisterSchemaType
  ): Promise<IPlayer | null> {
    const isNicknameInUse = await validatorsService.isUsernameInUse(
      data.username
    )
    if (isNicknameInUse) return null

    const newPlayerRef = push(ref(db, USERS_COLLECTION))
    const now = Date.now()

    const profile: IBasePlayerProfile = {
      nickname: data.username,
      avatar: defaultPlayerAvatar,
      role: PlayerRoleType.PLAYER,
      status: PlayerStatusType.ACTIVE,
      class: PlayerClassType.WARRIOR
    }

    const stats: IPlayerAttributes = {
      health: 100,
      agility: 5,
      luck: 1,
      attack: 10,
      defense: 5
    }

    const resources: IPlayerResources = {
      experience: 0,
      trophies: 0,
      gold: 0,
      diamond: 0
    }

    // Inventário inicial com 20 slots indexados e vazios
    const inventory: IPlayerInventory = createInitialInventory()

    const newPlayer: IPlayer = {
      id: newPlayerRef.key!,
      profile,
      stats,
      resources,
      inventory,
      achievements: [],
      createdAt: now,
      updatedAt: now,
      password: data.password // ⚠️ Em produção: hash
    } as IPlayer & { password: string }

    await set(newPlayerRef, newPlayer)
    return newPlayer
  },

  async loginPlayer(data: PlayerLoginSchemaType): Promise<IPlayer | null> {
    const playersRef = ref(db, USERS_COLLECTION)
    const snapshot = await get(playersRef)
    if (snapshot.exists()) {
      const players = snapshot.val()
      for (const id in players) {
        if (
          players[id].profile.nickname === data.username &&
          players[id].password === data.password
        ) {
          return { id, ...players[id] } as IPlayer
        }
      }
    }
    return null
  },

  async updatePlayer(userId: string, data: Partial<IPlayer>): Promise<void> {
    const userRef = ref(db, `${USERS_COLLECTION}/${userId}`)
    await update(userRef, data)
  },

  async deletePlayer(userId: string): Promise<void> {
    const userRef = ref(db, `${USERS_COLLECTION}/${userId}`)
    await remove(userRef)
  }
}
