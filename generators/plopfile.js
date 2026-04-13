module.exports = function (plop) {
    plop.setGenerator("entities", {
        description: "Create a new entity",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "Entity name:"
            }
        ],
        actions: [
            ...entitiesCreations,
        ]
    });
    plop.setGenerator("repositories", {
        description: "Create a new repository",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "Repository name:"
            }
        ],
        actions: [
            ...repositoriesCreations,
        ]
    });
    plop.setGenerator("test", {
        description: "Create a new test",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "Test name:"
            },
            {
                type: "input",
                name: "domain",
                message: "Domain name:"
            },
            {
                type: "input",
                name: "layer",
                message: "Layer name:"
            }
        ],
        actions: [
            {
                type: "add",
                path: "../src/slices/{{camelCase domain}}/{{camelCase layer}}/{{camelCase name}}.spec.ts",
                templateFile: "./templates/test.spec.ts.hbs"
            }
        ]
    })
};

const entitiesCreations = [
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/entities/index.ts",
        templateFile: "./templates/entities/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/entities/{{pascalCase name}}Entity.ts",
        templateFile: "./templates/entities/DomainEntity.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/entities/{{pascalCase name}}Entity.spec.ts",
        templateFile: "./templates/entities/DomainEntity.spec.ts.hbs"
    }
]

const repositoriesCreations = [
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/index.ts",
        templateFile: "./templates/repositories/contracts/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/add{{pascalCase name}}Repository.ts",
        templateFile: "./templates/repositories/contracts/addDomainRepository.ts.hbs"
    }
]