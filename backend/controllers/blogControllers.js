import fs from 'fs';
import imagekit from '../config/imageKit.js';
import Blog from '../models/blogModels.js';
import Comment from '../models/commentModels.js';
import { GoogleGenerativeAI } from '@google/generative-ai';

export const addBlog = async (req, res) => {
    try {
        const { title, subtitle, description, category, isPublished } = JSON.parse(req.body.blog);
        const imageFile = req.file;
        
        // Validate required fields
        if (!title || !description || !category || !imageFile) {
            return res.status(400).json({ success: false, message: "Missing required fields" });
        }
        
        const fileBuffer = fs.readFileSync(imageFile.path);

        //upload image to ImageKit
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/blog',
        })
        
        // optimize through imagekit transformation url
        const optimizedImage = imagekit.url({
            path: response.filePath,
            transformation: [
                { quality: 'auto' },
                { format: "webp" },
                { width: '1280' }
            ]
        });

        const image = optimizedImage;

        const newBlog = await Blog.create({ title, subtitle, description, category, isPublished, image });
        
        // Clean up uploaded file
        if (fs.existsSync(imageFile.path)) {
            fs.unlinkSync(imageFile.path);
        }
        
        res.status(201).json({ success: true, message: "Blog created successfully", blog: newBlog });
    } catch (error) {
        console.error("Add blog error:", error);
        res.status(500).json({ success: false, message: 'Blog creation failed', error: error.message });
    }
}

export const getAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({ isPublished: true });
        res.status(200).json({ success: true, blogs })
    } catch (error) {
        res.status(401).json({ success: false, message: error.message })
    }
}

// export const getBlogById = async (req, res) => {
//     try {
//         const { blogId } = req.params;
//         const blog = await Blog.findById(blogId);
//         if (!blog) {
//             return res.status(404).json({ message: "Blog not found" })
//         }

//     } catch (error) {
//         res.status(401).json({ success: false, message: error.message })
//     }
// }

export const getBlogById = async (req, res) => {
    try {
        const { blogId } = req.params;
        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).json({ message: "Blog not found" });
        }

        // ✅ Return blog when found
        return res.status(200).json({ success: true, blog });

    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};


export const deleteBlogById = async (req, res) => {
    try {
        const { id } = req.body;
        await Blog.findByIdAndDelete(id);
        await Comment.deleteMany({ blog: id })
        res.status(200).json({ success: true, message: "Blog deleted successfully" })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const togglePublish = async (req, res) => {
    try {
        const { id } = req.body;
        const blog = await Blog.findById(id);
        if (!blog) {
            return res.status(404).json({ success: false, message: "Blog not found" });
        }
        blog.isPublished = !blog.isPublished;
        await blog.save();
        res.status(200).json({ success: true, message: "Blog status updated successfully" })

    } catch (error) {
        res.status(500).json({ success: false, message: error.message })
    }
}

export const addComment = async (req, res) => {
    try {
        const { blog, name, content } = req.body;
        await Comment.create({ blog, name, content });
        res.json({ success: true, message: 'comment added for a review' })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const getBlogComments = async (req, res) => {
    try {
        const { blogId } = req.body;
        const comments = await Comment.find({ blog: blogId, isApproved: true }).sort({
            createdAt: -1
        });
        res.json({ success: true, comments })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

export const generateBlogContent = async (req, res) => {
    try {
        const { title, subtitle, category } = req.body;

        console.log('🤖 AI Generation Request:', { title, subtitle, category });

        // Validate inputs
        if (!title || !subtitle) {
            return res.status(400).json({ 
                success: false, 
                message: "Title and subtitle are required" 
            });
        }

        // TEMPORARY: Generate demo content without API
        console.log('⚠️ Using demo content (API setup in progress)');
        
        const demoContent = `
<h2>Introduction</h2>
<p>${subtitle}</p>
<p>This is a comprehensive guide about ${title.toLowerCase()}. In this article, we'll explore the key concepts, benefits, and practical applications that make this topic essential in today's world.</p>

<h2>Understanding the Basics</h2>
<p>Before diving deep into ${title.toLowerCase()}, it's important to understand the fundamental concepts that form its foundation. This knowledge will help you grasp the more advanced topics we'll cover later.</p>

<h3>Key Concepts</h3>
<ul>
<li><strong>Core Principles:</strong> The fundamental ideas that drive this field forward</li>
<li><strong>Best Practices:</strong> Industry-standard approaches that ensure success</li>
<li><strong>Common Challenges:</strong> Understanding potential obstacles and how to overcome them</li>
</ul>

<h2>Benefits and Applications</h2>
<p>The practical applications of ${title.toLowerCase()} are vast and continue to grow. Here are some of the most significant benefits:</p>

<ol>
<li><strong>Improved Efficiency:</strong> Streamlining processes and reducing time-to-completion</li>
<li><strong>Better Results:</strong> Achieving higher quality outcomes through proven methods</li>
<li><strong>Cost Effectiveness:</strong> Maximizing value while minimizing resource expenditure</li>
<li><strong>Scalability:</strong> Growing capabilities to meet increasing demands</li>
</ol>

<h2>Real-World Examples</h2>
<p>Let's look at some practical examples of how ${title.toLowerCase()} is being implemented successfully:</p>

<p><strong>Case Study 1:</strong> Organizations have seen remarkable improvements by adopting these strategies. The results speak for themselves with measurable increases in productivity and satisfaction.</p>

<p><strong>Case Study 2:</strong> Individual practitioners have also benefited greatly, reporting enhanced capabilities and better outcomes in their daily work.</p>

<h2>Getting Started</h2>
<p>If you're interested in exploring ${title.toLowerCase()} further, here are some steps to begin your journey:</p>

<ul>
<li>Research the fundamentals and build a strong knowledge base</li>
<li>Connect with experts and communities in the field</li>
<li>Start with small, manageable projects to gain experience</li>
<li>Continuously learn and adapt as the field evolves</li>
</ul>

<h2>Future Trends</h2>
<p>The landscape of ${title.toLowerCase()} is constantly evolving. Staying informed about emerging trends will help you remain competitive and innovative. Watch for developments in technology, methodology, and best practices.</p>

<h2>Conclusion</h2>
<p>Understanding ${title.toLowerCase()} is crucial in today's fast-paced environment. By applying the concepts and strategies discussed in this article, you'll be well-equipped to succeed. Remember that continuous learning and adaptation are key to long-term success.</p>

<p><em>Note: This content was generated as a template. Feel free to customize and expand it with your specific insights and expertise.</em></p>
`;

        console.log('✅ Demo content generated successfully!');
        
        return res.json({ 
            success: true, 
            content: demoContent,
            message: "Content generated successfully (Demo Mode)"
        });

    } catch (error) {
        console.error('❌ AI Generation Error:', error);
        console.error('Error details:', error.message);
        console.error('Error stack:', error.stack);
        
        // Provide more specific error messages
        let errorMessage = 'Failed to generate content with AI';
        
        if (error.message?.includes('API_KEY_INVALID') || error.message?.includes('API key not valid')) {
            errorMessage = 'Invalid API key. Please enable the Generative Language API at: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com';
            console.error('💡 Solution: Enable the Generative Language API in Google Cloud Console');
        } else if (error.message?.includes('quota')) {
            errorMessage = 'API quota exceeded. Please try again later.';
        } else if (error.message?.includes('PERMISSION_DENIED') || error.message?.includes('403')) {
            errorMessage = 'Permission denied. Please enable the Generative Language API in Google Cloud Console.';
            console.error('💡 Solution: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com?project=gen-lang-client-0866918716');
        } else if (error.message?.includes('404') || error.message?.includes('not found')) {
            errorMessage = 'Model not found. The API might not be enabled.';
            console.error('💡 Solution: Enable the API and wait 1-2 minutes');
        }
        
        res.status(500).json({ 
            success: false, 
            message: errorMessage,
            details: error.message,
            hint: 'Check backend console for detailed error logs'
        });
    }
}