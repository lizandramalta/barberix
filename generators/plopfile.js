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
    plop.setGenerator("use cases", {
        description: "Create a new use case",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "Use case name:"
            }
        ],
        actions: [
            ...repositoriesCreations,
            ...useCasesCreations,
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
                path: "../src/slices/{{camelCase domain}}/{{camelCase layer}}/{{pascalCase name}}.spec.ts",
                templateFile: "./templates/test.spec.ts.hbs"
            }
        ]
    }),
    plop.setGenerator("domain crud", {
        description: "Create a new domain with all its layers and tests",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "Domain name:"
            }
        ],
        actions: [
            ...entitiesCreations,
            ...repositoriesCreations,
            ...useCasesCreations,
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

const useCasesCreations = [
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/index.ts",
        templateFile: "./templates/useCases/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/add{{pascalCase name}}/index.ts",
        templateFile: "./templates/useCases/addDomain/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/add{{pascalCase name}}/Add{{pascalCase name}}.ts",
        templateFile: "./templates/useCases/addDomain/AddDomain.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/add{{pascalCase name}}/Add{{pascalCase name}}.spec.ts",
        templateFile: "./templates/useCases/addDomain/AddDomain.spec.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/load{{pascalCase name}}/index.ts",
        templateFile: "./templates/useCases/loadDomain/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/load{{pascalCase name}}/Load{{pascalCase name}}.ts",
        templateFile: "./templates/useCases/loadDomain/LoadDomain.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/load{{pascalCase name}}/Load{{pascalCase name}}.spec.ts",
        templateFile: "./templates/useCases/loadDomain/LoadDomain.spec.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/load{{pascalCase name}}ByPage/index.ts",
        templateFile: "./templates/useCases/loadDomainByPage/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/load{{pascalCase name}}ByPage/Load{{pascalCase name}}ByPage.ts",
        templateFile: "./templates/useCases/loadDomainByPage/LoadDomainByPage.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/load{{pascalCase name}}ByPage/Load{{pascalCase name}}ByPage.spec.ts",
        templateFile: "./templates/useCases/loadDomainByPage/LoadDomainByPage.spec.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/delete{{pascalCase name}}/index.ts",
        templateFile: "./templates/useCases/deleteDomain/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/delete{{pascalCase name}}/Delete{{pascalCase name}}.ts",
        templateFile: "./templates/useCases/deleteDomain/DeleteDomain.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/delete{{pascalCase name}}/Delete{{pascalCase name}}.spec.ts",
        templateFile: "./templates/useCases/deleteDomain/DeleteDomain.spec.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/update{{pascalCase name}}/index.ts",
        templateFile: "./templates/useCases/updateDomain/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/update{{pascalCase name}}/Update{{pascalCase name}}.ts",
        templateFile: "./templates/useCases/updateDomain/UpdateDomain.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/useCases/update{{pascalCase name}}/Update{{pascalCase name}}.spec.ts",
        templateFile: "./templates/useCases/updateDomain/UpdateDomain.spec.ts.hbs"
    }
]

const repositoriesCreations = [
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/index.ts",
        templateFile: "./templates/repositories/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/index.ts",
        templateFile: "./templates/repositories/contracts/index.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/Add{{pascalCase name}}Repository.ts",
        templateFile: "./templates/repositories/contracts/AddDomainRepository.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/Load{{pascalCase name}}Repository.ts",
        templateFile: "./templates/repositories/contracts/LoadDomainRepository.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/Load{{pascalCase name}}ByPageRepository.ts",
        templateFile: "./templates/repositories/contracts/LoadDomainByPageRepository.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/Delete{{pascalCase name}}Repository.ts",
        templateFile: "./templates/repositories/contracts/DeleteDomainRepository.ts.hbs"
    },
    {
        type: "add",
        path: "../src/slices/{{camelCase name}}/repositories/contracts/Update{{pascalCase name}}Repository.ts",
        templateFile: "./templates/repositories/contracts/UpdateDomainRepository.ts.hbs"
    }
]