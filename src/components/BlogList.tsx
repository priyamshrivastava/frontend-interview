import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Skeleton } from './ui/skeleton'

interface Blog {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage: string
  content: string
}

const fetchBlogs = async (): Promise<Blog[]> => {
  const response = await fetch('http://localhost:3001/blogs')
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json()
}

export default function BlogList() {
  const { data: blogs, isLoading, error } = useQuery({
    queryKey: ['blogs'],
    queryFn: fetchBlogs,
  })

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex flex-col space-y-3">
            <Skeleton className="h-[125px] w-full rounded-xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs?.map((blog) => (
        <Link key={blog.id} to={`/blogs/${blog.id}`}>
          <Card className="h-full hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex gap-2 mb-2">
                {blog.category.map((cat) => (
                  <Badge key={cat} variant="secondary">{cat}</Badge>
                ))}
              </div>
              <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
              <CardDescription>{new Date(blog.date).toLocaleDateString()}</CardDescription>
            </CardHeader>
            <CardContent>
              <img 
                src={blog.coverImage} 
                alt={blog.title} 
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <p className="text-muted-foreground line-clamp-3">
                {blog.description}
              </p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
