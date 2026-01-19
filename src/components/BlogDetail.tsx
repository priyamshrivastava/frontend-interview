import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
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

const fetchBlog = async (id: string): Promise<Blog> => {
  const response = await fetch(`http://localhost:3001/blogs/${id}`)
  if (!response.ok) {
    throw new Error('Network response was not ok')
  }
  return response.json()
}

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>()
  
  const { data: blog, isLoading, error } = useQuery({
    queryKey: ['blog', id],
    queryFn: () => fetchBlog(id!),
    enabled: !!id,
  })

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>
    )
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  if (!blog) {
    return <div>Blog not found</div>
  }

  return (
    <article className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-4">
        <div className="flex gap-2">
          {blog.category.map((cat) => (
            <Badge key={cat} variant="secondary">{cat}</Badge>
          ))}
        </div>
        <h1 className="text-4xl font-bold tracking-tight">{blog.title}</h1>
        <p className="text-muted-foreground">
          {new Date(blog.date).toLocaleDateString()}
        </p>
      </div>

      <img 
        src={blog.coverImage} 
        alt={blog.title} 
        className="w-full aspect-video object-cover rounded-lg border"
      />

      <div className="prose prose-gray max-w-none">
        <p className="text-xl text-muted-foreground leading-relaxed">
          {blog.description}
        </p>
        <div className="mt-8 whitespace-pre-wrap leading-relaxed">
          {blog.content}
        </div>
      </div>
    </article>
  )
}
