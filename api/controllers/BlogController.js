module.exports = {

async index(req, res) {

  const search = req.query.search || '';
  const sort = req.query.sort || 'newest';

  let posts = await BlogPost.find();

  // Search bar functionality

  if (search) {

    const searchLower = search.toLowerCase();

    posts = posts.filter(post =>
      post.title.toLowerCase().includes(searchLower) ||
      post.body.toLowerCase().includes(searchLower)
    );

  }

  // Sort function

  if (sort === 'oldest') {
    posts.sort((a, b) => a.id - b.id);
  } else {
    posts.sort((a, b) => b.id - a.id);
  }

  return res.view('pages/blog', {
    currentPage: 'blog',
    posts,
    search,
    sort
  });

},

// Sends to create page

async newForm(req, res) {

  return res.view('pages/new-post', {
    currentPage: ''
  });

},

// Creates new blog post based on inserted text

async create(req, res) {

    const { title, body } = req.body;

    if (!title || !body) {
      return res.badRequest('Title and body are required.');
    }

    await BlogPost.create({
      title,
      body
    });

    return res.redirect('/blog');

  },

  // Post edit form functionality 

  async editForm(req, res) {

    const posts = await BlogPost.find()
      .sort('id DESC');

    let selectedPost = null;

    if (req.params.id) {

      selectedPost = await BlogPost.findOne({
        id: req.params.id
      });

      if (!selectedPost) {
        return res.notFound();
      }

    }

    return res.view('pages/edit-post', {
      currentPage: '',
      posts,
      selectedPost
    });

  },

  // Updates a post 

  async update(req, res) {

    const { title, body } = req.body;

    if (!title || !body) {
      return res.badRequest('Title and body are required.');
    }

    const updatedPost = await BlogPost.updateOne({
      id: req.params.id
    }).set({
      title,
      body
    });

    if (!updatedPost) {
      return res.notFound();
    }

    return res.redirect('/blog');

  },

  /* Delete a post
  POST /blog/delete/:id */
  async destroy(req, res) {

    const deletedPost = await BlogPost.destroyOne({
      id: req.params.id
    });

    if (!deletedPost) {
      return res.notFound();
    }

    return res.redirect('/blog');

  }

};