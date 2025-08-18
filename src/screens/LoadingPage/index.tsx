import * as S from './styles'
import { GiSpinningSword } from 'react-icons/gi'

interface ILoadingPage {}

const LoadingPage = ({}: ILoadingPage) => {
  return (
    <S.LoadingPage>
      <S.Loading>
        <GiSpinningSword />
      </S.Loading>
    </S.LoadingPage>
  )
}

export default LoadingPage
