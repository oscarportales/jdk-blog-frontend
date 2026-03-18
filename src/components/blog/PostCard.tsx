// components/PostCard.tsx
import '../../styles/posts.css';

interface PostCardProps {
  imagen: string | undefined;
  titulo: string;
  subtitulo: string | undefined;
}

function PostCard({ imagen, titulo, subtitulo }: PostCardProps) {
  return (
    <div className="flex flex-col items-center text-center">

      {/* imagen del post */}
      <div className="w-full max-w-sm h-64 overflow-hidden rounded-2xl bg-blue-100">
        {imagen && <img src={imagen} alt={titulo} className="w-full h-full object-cover" />}
      </div>

      <div className="pt-4 px-2">
        <p className="post-title text-xl font-medium text-black text-center mb-1">
          {titulo}
        </p>
        {subtitulo && (
          <p className="text-base font-bold text-blue-600">
            {subtitulo}
          </p>
        )}
      </div>

    </div>
  );
}

export default PostCard;