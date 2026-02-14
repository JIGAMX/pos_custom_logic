{
    'name': 'POS Custom Logic',
    'version': '1.0',
    'category': 'Sales/Point of Sale',
    'summary': 'Custom logic for Point of Sale',
    'depends': ['point_of_sale'],
    'data': [],
    'assets': {
        'point_of_sale._assets_pos': [
            'pos_custom_logic/static/src/app/screens/product_screen/product_screen.xml',
            'pos_custom_logic/static/src/app/screens/product_screen/product_screen.js',
        ],
    },
    'installable': True,
    'application': False,
    'license': 'LGPL-3',
}
