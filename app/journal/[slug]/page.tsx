// ... imports はそのまま ...
// 追加で必要ならGoogle FontのimportなどはlayoutでやってるからOK

export default async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await getPostContent(slug);

  return (
    // 画面いっぱいの高さを確保して、背景を紙の色に
    <article className="h-[calc(100vh-64px)] w-full bg-[#fcfbf9] overflow-hidden flex flex-col">
      
      {/* 縦書きエリア
        - overflow-x-auto: 横スクロールを許可
        - flex-row-reverse: コンテンツの並びを右始まりにする（これ重要！）
      */}
      <div className="flex-1 w-full overflow-x-auto overflow-y-hidden hide-scrollbar cursor-grab active:cursor-grabbing">
        
        {/* コンテナ：ここが「巻物」みたいに横に伸びる */}
        <div className="h-full py-10 px-6 md:px-20 min-w-max flex flex-row-reverse items-start gap-12">

          {/* 1. タイトルとメタ情報（一番右＝最初に目に入る） */}
          <header className="h-full flex flex-col justify-start items-end tategaki pt-10 select-none pointer-events-none">
             <div className="text-sm text-stone-500 font-serif tracking-widest mb-4">
              {post.date.replace(/-/g, '.')}
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-stone-800 leading-relaxed mb-8 tracking-widest border-l-2 border-stone-800 pl-4 ml-4">
              {post.title}
            </h1>
            <div className="text-sm border border-stone-300 px-2 py-1 text-stone-500 rounded-sm">
              {post.category}
            </div>
            
            {/* 著者名 */}
            <div className="mt-auto text-stone-600 font-serif">
               いしこ 著
            </div>
          </header>

          {/* 2. アイキャッチ画像（タイトルの次に見える） */}
          {post.image && (
            <div className="h-[70vh] shrink-0">
               <img 
                 src={post.image} 
                 alt={post.title} 
                 className="h-full w-auto object-cover rounded shadow-md sepia-[0.2]" // セピアを入れてレトロに
               />
               <p className="tategaki text-xs text-stone-400 mt-2 text-right h-full">
                 挿絵: {post.title}
               </p>
            </div>
          )}

          {/* 3. 本文エリア（縦書き） */}
          <div className="h-full tategaki text-base md:text-lg text-[#2b2b2b] leading-loose text-justify">
             {/* ArticleBodyの中で dangerouslySetInnerHTML している要素にも
               .tategaki が効くように、親にクラスを当てておく
             */}
             <ArticleBody contentHtml={post.contentHtml} />
          </div>

          {/* 4. 奥付（読み終わった場所＝一番左） */}
          <footer className="h-full tategaki flex items-end justify-center border-r border-stone-200 pr-8 text-stone-400 text-sm">
             <div className="flex gap-4 items-center">
               <p>読了</p>
               <div className="w-[1px] h-20 bg-stone-300"></div>
               <ShareButtons 
                 title={post.title}
                 url={`https://ishiko-daily.com/journal/${post.slug}`} 
               />
             </div>
          </footer>

        </div>
      </div>
    </article>
  );
}