// Improved script.js

const menu = [
    {
        name: 'Breakfast',
        items: [
            {
                name: 'Eggs',
                variants: [
                    { type: 'Scrambled', isCena: false, specs: { eggSize: 'large', additionalItems: ['salt', 'pepper'] } },
                    { type: 'Boiled', isCena: false, specs: { eggSize: 'medium', additionalItems: [] } }
                ],
            },
            {
                name: 'Sausage',
                variants: [
                    { type: 'Pork', isCena: false, specs: { spiceLevel: 'medium', additionalItems: ['ketchup', 'mustard'] } },
                    { type: 'Turkey', isCena: false, specs: { spiceLevel: 'mild', additionalItems: [] } }
                ],
            },
            {
                name: 'Bread/Tortilla',
                variants: [
                    { type: 'Whole Wheat', isCena: false, specs: {} },
                    { type: 'Corn Tortilla', isCena: false, specs: {} },
                ],
            }
        ]
    },
    {
        name: 'Lunch',
        items: [ /* Existing lunch items with improved variant handling */ ] },
    {
        name: 'Dinner',
        items: [ /* Existing dinner items with improved variant handling and isCena flag */ ] }
];

// Export or use the menu as needed
export default menu;
