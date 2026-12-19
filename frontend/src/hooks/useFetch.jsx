
import { useEffect, useState } from 'react'

const useFetch = (url) => {
  const [api_data, setApi_data] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return

    const controller = new AbortController()

    async function getRequest() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(url, {
          method: "GET",
          credentials: "include",
          signal: controller.signal
        })

        const data = await response.json()

        if (!response.ok || data.status === "error") {
            setApi_data(data)
            setLoading(false)
        }

        setApi_data(data)
        setLoading(false)

      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message)
          setLoading(false)
          console.log("Sorry, an error occurred:", error)
        }
      }
    }

    getRequest()

    return () => controller.abort()

  }, [url])

  return { api_data, setApi_data, loading, error}
}

export default useFetch
