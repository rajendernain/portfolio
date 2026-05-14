/**
 * Additional API Route Documentation
 * 
 * This file contains JSDoc comments for remaining API routes.
 * These annotations are used by swagger-jsdoc to generate OpenAPI documentation.
 */

/**
 * @swagger
 * /api/auth/verifyemail:
 *   post:
 *     summary: Verify user email
 *     description: Verify user's email address using the token sent via email
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token]
 *             properties:
 *               token:
 *                 type: string
 *                 description: Email verification token
 *     responses:
 *       200:
 *         description: Email verified successfully
 *       400:
 *         description: Invalid or expired token
 */

/**
 * @swagger
 * /api/auth/resetemail:
 *   post:
 *     summary: Request password reset
 *     description: Send password reset email to user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *     responses:
 *       200:
 *         description: Reset email sent successfully
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /api/auth/resetpassword:
 *   post:
 *     summary: Reset user password
 *     description: Reset password using the token sent via email
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token, password]
 *             properties:
 *               token:
 *                 type: string
 *               password:
 *                 type: string
 *                 minLength: 6
 *     responses:
 *       200:
 *         description: Password reset successfully
 *       400:
 *         description: Invalid token or password
 */

/**
 * @swagger
 * /api/auth/2fa/setup:
 *   post:
 *     summary: Setup two-factor authentication
 *     description: Generate QR code and secret for 2FA setup
 *     tags: [Authentication]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: 2FA setup data returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 qrCodeUrl:
 *                   type: string
 *                 secret:
 *                   type: string
 */

/**
 * @swagger
 * /api/auth/2fa/validate:
 *   post:
 *     summary: Validate two-factor authentication token
 *     description: Verify 2FA token and complete authentication
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token]
 *             properties:
 *               token:
 *                 type: string
 *                 description: 6-digit 2FA token
 *     responses:
 *       200:
 *         description: 2FA validation successful
 *       400:
 *         description: Invalid 2FA token
 */

/**
 * @swagger
 * /api/auth/profile:
 *   get:
 *     summary: Get user profile
 *     description: Retrieve authenticated user's profile information
 *     tags: [Authentication]
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: User profile retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         $ref: '#/components/responses/UnauthorizedError'
 */

/**
 * @swagger
 * /api/portfolio/achievement/getAchievement:
 *   get:
 *     summary: Get all achievements
 *     description: Retrieve list of all achievements
 *     tags: [Portfolio - Achievements]
 *     responses:
 *       200:
 *         description: Achievements retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Achievement'
 */

/**
 * @swagger
 * /api/portfolio/achievement/postAchievement:
 *   post:
 *     summary: Create new achievement
 *     description: Add a new achievement to the portfolio
 *     tags: [Portfolio - Achievements]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Achievement'
 *     responses:
 *       201:
 *         description: Achievement created successfully
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 */

/**
 * @swagger
 * /api/portfolio/achievement/deleteAchievement:
 *   delete:
 *     summary: Delete achievement
 *     description: Remove an achievement from the portfolio
 *     tags: [Portfolio - Achievements]
 *     security:
 *       - cookieAuth: []
 *     parameters:
 *       - in: query
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Achievement deleted successfully
 *       404:
 *         $ref: '#/components/responses/NotFoundError'
 */

/**
 * @swagger
 * /api/portfolio/blog/getBlogs:
 *   get:
 *     summary: Get all blog posts
 *     description: Retrieve list of all blog posts
 *     tags: [Portfolio - Blog]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *     responses:
 *       200:
 *         description: Blog posts retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Blog'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     page:
 *                       type: integer
 *                     limit:
 *                       type: integer
 */

/**
 * @swagger
 * /api/portfolio/blog/postBlogs:
 *   post:
 *     summary: Create new blog post
 *     description: Add a new blog post to the portfolio
 *     tags: [Portfolio - Blog]
 *     security:
 *       - cookieAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Blog'
 *     responses:
 *       201:
 *         description: Blog post created successfully
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 */

/**
 * @swagger
 * /api/portfolio/certificates/getCertificates:
 *   get:
 *     summary: Get all certificates
 *     description: Retrieve list of all certificates
 *     tags: [Portfolio - Certificates]
 *     responses:
 *       200:
 *         description: Certificates retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Certificate'
 */

/**
 * @swagger
 * /api/portfolio/contact/postContact:
 *   post:
 *     summary: Submit contact form
 *     description: Submit a contact form message
 *     tags: [Portfolio - Contact]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, message]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Message sent successfully
 *       400:
 *         $ref: '#/components/responses/ValidationError'
 */

/**
 * @swagger
 * /api/portfolio/education/getEdu:
 *   get:
 *     summary: Get all education records
 *     description: Retrieve list of all education entries
 *     tags: [Portfolio - Education]
 *     responses:
 *       200:
 *         description: Education records retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Education'
 */

/**
 * @swagger
 * /api/portfolio/experience/getExp:
 *   get:
 *     summary: Get all work experiences
 *     description: Retrieve list of all work experience entries
 *     tags: [Portfolio - Experience]
 *     responses:
 *       200:
 *         description: Work experiences retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Experience'
 */

/**
 * @swagger
 * /api/portfolio/hero/getSection:
 *   get:
 *     summary: Get hero section data
 *     description: Retrieve hero section configuration
 *     tags: [Portfolio - Hero]
 *     responses:
 *       200:
 *         description: Hero section retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/Hero'
 */

/**
 * @swagger
 * /api/portfolio/service/getServices:
 *   get:
 *     summary: Get all services
 *     description: Retrieve list of all services offered
 *     tags: [Portfolio - Services]
 *     responses:
 *       200:
 *         description: Services retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Service'
 */

