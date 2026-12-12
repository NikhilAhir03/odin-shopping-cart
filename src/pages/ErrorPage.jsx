import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

function ErrorPage() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <main style={{ maxWidth: '40rem', margin: '0 auto', padding: '4rem 1rem', textAlign: 'center' }}>
      <h1>{notFound ? 'Page not found' : 'Something went wrong'}</h1>
      <p style={{ margin: '0.75rem 0 1.5rem' }}>
        {notFound ? 'There is nothing on this shelf.' : 'Please try again in a moment.'}
      </p>
      <Link to="/" className="button">
        Back to the home page
      </Link>
    </main>
  )
}

export default ErrorPage
