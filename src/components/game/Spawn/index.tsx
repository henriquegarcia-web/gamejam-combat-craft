import { useMemo } from 'react'
import * as S from './styles'

export type SpawnType =
  | 'wood_01'
  | 'wood_02'
  | 'rock_01'
  | 'rock_02'
  | 'metal'
  | 'gold'
  | 'cristal'

export interface ISpawn {
  type: SpawnType
  top: number
  left: number
  size: number
}

const Spawn = ({ type, top, left, size }: ISpawn) => {
  const spawnImage = useMemo(() => {
    switch (type) {
      case 'wood_01':
        return '/assets/tiles/map_tile_tree_02.png'
      case 'wood_02':
        return '/assets/tiles/map_tile_tree_02.png'
      case 'rock_01':
        return '/assets/tiles/map_tile_rock_01.png'
      case 'rock_02':
        return '/assets/tiles/map_tile_rock_02.png'
      case 'metal':
        return '/assets/tiles/map_tile_metal_rock.png'
      case 'gold':
        return '/assets/tiles/map_tile_gold_rock.png'
      case 'cristal':
        return '/assets/tiles/map_tile_cristal_rock.png'

      default:
        return 'rock_01'
    }
  }, [type])

  return (
    <S.Spawn
      style={{
        top: `${top}px`,
        left: `${left}px`,
        width: `${size}px`,
        height: `${size}px`
      }}
    >
      <S.SpawnImage src={spawnImage} alt="Item aleatório" />
    </S.Spawn>
  )
}

export default Spawn
