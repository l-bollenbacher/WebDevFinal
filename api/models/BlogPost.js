module.exports = {

    attributes: {

        title: {
            type: 'string',
            required: true,
            maxLength: 150
        },

        body: {
            type: 'string',
            required: true,
            columnType: 'longtext'
        }

    }

};