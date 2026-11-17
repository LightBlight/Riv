import 'dotenv/config';

function required(key: string): string {
    const value: string | undefined = process.env[key.toUpperCase()];

    if (!value){
        throw new Error(`Environment variable ${key} not found!`);
    }
    return value;
}

const env = {
    SAINT: required('saint'),
    ADMIN: required('admin'),
    BOTS: required('bots'),
    SLUGCAT: required('slugcat'),

    DS_TOKEN: required('discord_token'),
    GH_TOKEN: required('github_token'),
    
    channels: {
        TEST_BOTS: required('bots_test_channel')
    }
}

export default env;