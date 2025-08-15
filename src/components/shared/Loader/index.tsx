import * as S from './styles'

import { ImSpinner5 } from 'react-icons/im'

interface ILoader {}

const Loader = ({}: ILoader) => {
  return (
    <S.Loader>
      <ImSpinner5 />
    </S.Loader>
  )
}

export default Loader
