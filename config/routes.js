/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {

  '/': {
    view: 'pages/home',
    locals: {
      currentPage: 'home'
    }
  },

  '/syllabus': {
    view: 'pages/syllabus',
    locals: {
      currentPage: 'syllabus'
    }
  },

  '/blog': {
    view: 'pages/blog',
    locals: {
      currentPage: 'blog'
    }
  },


'GET /blog': 'BlogController.index',

'GET /blog/new': 'BlogController.newForm',
'POST /blog/new': 'BlogController.create',

'GET /blog/edit': 'BlogController.editForm',
'GET /blog/edit/:id': 'BlogController.editForm',

'POST /blog/edit/:id': 'BlogController.update',

'POST /blog/delete/:id': 'BlogController.destroy',
};
