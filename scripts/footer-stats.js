hexo.extend.filter.register('after_render:html', function (html) {
    if (!html.includes('STELLAR_POST_COUNT') &&
        !html.includes('STELLAR_WORD_COUNT')) {
        return html;
    }

    const posts = hexo.locals.get('posts');
    const totalcount = hexo.extend.helper.get('totalcount');

    const postCount = posts.length;
    const wordCount = typeof totalcount === 'function'
        ? totalcount.call(hexo, { posts })
        : '--';

    return html
        .replaceAll('STELLAR_POST_COUNT', String(postCount))
        .replaceAll('STELLAR_WORD_COUNT', String(wordCount));
});