import { http } from '@/api/api'
import { Button } from '@/components/ui/button'
import { useLinkStore } from '@/store/links.store'
import { DownloadSimple, Link as LinkIcon } from '@phosphor-icons/react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { ShortLink } from './short-link'

const LinkList = () => {
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const { links, setLinks } = useLinkStore()

  useEffect(() => {
    http.shortLink
      .fetch()
      .then(setLinks)
      .catch(() => {
        toast.error('Ocorreu um erro ao carregar os links.')
      })
      .finally(() => setFetching(false))
  }, [setLinks])

  const handleOnDownload = () => {
    setLoading(true)

    http.shortLink
      .export()
      .then(({ url }) => {
        window.open(url, '_blank')
        toast.success('Links exportados com sucesso!')
      })
      .catch(() => {
        toast.error('Ocorreu um erro ao tentar exportar os links.')
      })
      .finally(() => {
        setLoading(false)
      })
  }

  return (
    <div className="card w-full md:max-w-[580px] md:mt-14">
      <div className="flex justify-between items-center mb-5">
        <p className="text-lg">Meus links</p>
        <Button
          variant="secondary"
          onClick={handleOnDownload}
          disabled={loading || fetching || links.length === 0}
        >
          <DownloadSimple /> {loading ? 'Baixando...' : 'Baixar CSV'}
        </Button>
      </div>

      <div>
        {fetching && (
          <div className="flex flex-col items-center py-6">
            <p className="text-gray-500 text-center text-xs">Carregando...</p>
          </div>
        )}

        {!fetching &&
          links.map(link => (
            <div key={link.code}>
              <hr className="border-gray-200 my-4" />
              <ShortLink {...link} />
            </div>
          ))}

        {!fetching && links.length === 0 && (
          <div className="flex flex-col items-center py-6">
            <p className="text-gray-500 text-center text-xs">
              <LinkIcon size={32} className="text-gray-400 mx-auto mb-3" />
              ainda não existem links cadastrados
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default LinkList
