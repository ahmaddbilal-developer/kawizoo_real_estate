import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User, Tag, Share2, Check } from 'lucide-react';
import { blogPosts, formatDate } from '../data/mockData';

const BlogArticle = () => {
    const { id } = useParams();
    const article = blogPosts.find((post) => post.id === parseInt(id));
    const [copied, setCopied] = useState(false);

    const articleUrl = typeof window !== 'undefined' ? window.location.href : '';
    const articleTitle = article?.title || '';

    // Copy link to clipboard
    const handleCopyLink = () => {
        navigator.clipboard.writeText(articleUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Share on Facebook
    const handleShareFacebook = () => {
        const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`;
        window.open(facebookUrl, '_blank', 'width=600,height=400');
    };

    // Share on Twitter
    const handleShareTwitter = () => {
        const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(articleUrl)}&text=${encodeURIComponent(articleTitle)}`;
        window.open(twitterUrl, '_blank', 'width=600,height=400');
    };

    // Share on LinkedIn
    const handleShareLinkedIn = () => {
        const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`;
        window.open(linkedInUrl, '_blank', 'width=600,height=400');
    };

    if (!article) {
        return (
            <div className="pt-14 min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Article Not Found</h2>
                    <Link to="/blog" className="btn-gradient px-8 py-3 inline-block">
                        Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="pt-14 min-h-screen bg-gradient-to-b from-gray-50 to-white">
            <div className="container-custom py-8">
                {/* Back Button */}
                <Link
                    to="/blog"
                    className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Blog
                </Link>

                {/* Article Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto"
                >
                    {/* Category Badge */}
                    <div className="mb-4">
                        <span className="px-4 py-2 bg-gradient-blue-purple text-white text-sm font-semibold rounded-lg">
                            {article.category}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                        {article.title}
                    </h1>

                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-6 mb-8 text-gray-600">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>{formatDate(article.date)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-5 h-5" />
                            <span>{article.readTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-5 h-5" />
                            <span>{article.author}</span>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="relative h-96 rounded-2xl overflow-hidden mb-12">
                        <img
                            src={article.image}
                            alt={article.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Tags */}
                    {article.tags && article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-8">
                            {article.tags.map((tag, index) => (
                                <span
                                    key={index}
                                    className="flex items-center gap-1 px-3 py-1 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-lg"
                                >
                                    <Tag className="w-3 h-3" />
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Article Content */}
                    <div
                        className="prose prose-lg max-w-none mb-12"
                        dangerouslySetInnerHTML={{ __html: article.content }}
                        style={{
                            lineHeight: '1.8',
                        }}
                    />

                    {/* Author Info */}
                    <div className="card p-8 bg-gradient-to-br from-indigo-50 to-purple-50 mb-12">
                        <div className="flex items-center gap-4 mb-4">
                            {article.authorImage && (
                                <img
                                    src={article.authorImage}
                                    alt={article.author}
                                    className="w-16 h-16 rounded-full object-cover ring-4 ring-white"
                                />
                            )}
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">About the Author</h3>
                                <p className="text-gray-600">{article.author}</p>
                            </div>
                        </div>
                        <p className="text-gray-700">
                            {article.author} is a real estate expert at Kawizo, specializing in {article.category.toLowerCase()}. With years of experience in the industry, they provide valuable insights to help you make informed real estate decisions.
                        </p>
                    </div>

                    {/* Share Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-between p-6 bg-gray-50 rounded-2xl gap-4">
                        <h3 className="text-lg font-bold text-gray-900">Share this article</h3>
                        <div className="flex flex-wrap gap-3 justify-center">
                            <button
                                onClick={handleCopyLink}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-indigo-500 transition-colors font-semibold text-gray-700"
                            >
                                {copied ? (
                                    <>
                                        <Check className="w-5 h-5 text-green-500" />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Share2 className="w-5 h-5 text-indigo-600" />
                                        Copy Link
                                    </>
                                )}
                            </button>
                            <button
                                onClick={handleShareFacebook}
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                            >
                                Facebook
                            </button>
                            <button
                                onClick={handleShareTwitter}
                                className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors font-semibold"
                            >
                                Twitter
                            </button>
                            <button
                                onClick={handleShareLinkedIn}
                                className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold"
                            >
                                LinkedIn
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Related Articles */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="max-w-4xl mx-auto mt-16"
                >
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Articles</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {blogPosts
                            .filter((post) => post.id !== article.id && post.category === article.category)
                            .slice(0, 2)
                            .map((post) => (
                                <Link
                                    key={post.id}
                                    to={`/blog/${post.id}`}
                                    className="card card-hover group"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <span className="text-sm text-indigo-600 font-semibold">{post.category}</span>
                                        <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2 group-hover:text-indigo-600 transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="text-gray-600 text-sm line-clamp-2">{post.excerpt}</p>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default BlogArticle;
