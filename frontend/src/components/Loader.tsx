import { FadeLoader } from 'react-spinners'

const Loader = () => {
  return (
    <div className='w-full h-80 flex flex-1 items-center justify-center'>
        <FadeLoader height={8} width={8} radius={20} color='#343434'/>
    </div>
  )
}

export default Loader