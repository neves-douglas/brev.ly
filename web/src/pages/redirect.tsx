import { ApiError } from '@/api/client'
import { http } from '@/api/api'
import { useLinkStore } from '@/store/links.store'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

export function Redirect() {
  const { 'url-encurtada': code } = useParams()
  const navigate = useNavigate()
  const { updateCount } = useLinkStore()
  const [originalUrl, setOriginalUrl] = useState('')
  const hasFetched = useRef(false)

  useEffect(() => {
    if (!code || hasFetched.current) return

    hasFetched.current = true
    updateCount(code)

    http.originalLink
      .get(code)
      .then(link => {
        setOriginalUrl(link)
        window.location.href = link
      })
      .catch(error => {
        if (error instanceof ApiError && error.status === 404) {
          navigate('/not-found', { replace: true })
        } else {
          navigate('/not-found', { replace: true })
        }
      })
  }, [code, navigate, updateCount])

  return (
    <div className="bg-white self-center md:px-12 px-5 py-12 md:py-16 text-center max-w-[580px] rounded-[.5rem]">
      <img
        className="mx-auto mb-6"
        src="/assets/logo-Icon.svg"
        alt="Logo da brev.ly"
      />
      <p className="text-xl text-gray-600 mb-6">Redirecionando...</p>
      <p className="text-md text-gray-500 mb-1">
        O link será aberto automaticamente em alguns instantes.
      </p>
      <p className="text-md text-gray-500">
        Não foi redirecionado?{' '}
        {originalUrl ? (
          <a href={originalUrl} className="underline text-blue-base">
            Acesse aqui
          </a>
        ) : (
          <span className="text-gray-400">Aguarde...</span>
        )}
        .
      </p>
    </div>
  )
}
