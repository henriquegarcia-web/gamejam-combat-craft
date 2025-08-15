import { equalTo, get, orderByChild, query, ref } from 'firebase/database'
import { db } from '../lib/firebase'
import { USERS_COLLECTION } from './collections'

export const validatorsService = {
  async isUsernameInUse(
    username: string,
    excludeUsername?: string
  ): Promise<boolean> {
    if (excludeUsername && username === excludeUsername) {
      return false
    }

    try {
      const usersRef = ref(db, USERS_COLLECTION)
      const usernameQuery = query(
        usersRef,
        orderByChild('profile/nickname'),
        equalTo(username)
      )

      const snapshot = await get(usernameQuery)
      return snapshot.exists()
    } catch (error) {
      console.error('Erro ao verificar USERNAME:', error)
      return false
    }
  }
}
