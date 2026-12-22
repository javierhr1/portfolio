import { Portfolio } from '@/components/portfolio/portfolio'
import { getLang } from './lang'

export default async function Page() {
  return <Portfolio initialLang={await getLang()} />
}
