import { RpcException } from '@nestjs/microservices';
import 'dotenv/config';
import * as joi from 'joi';
import { HttpStatus } from '@nestjs/common';

export interface IEnvs {
  PORT: number;
  NATS_SERVERS: string;
  NATS_SERVICE: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
}

const envSchema = joi
  .object({
    PORT: joi.number().required(),
    NATS_SERVERS: joi.array().items(joi.string()).required(),
    NATS_SERVICE: joi.string().required(),
    DATABASE_URL: joi.string().required(),
    JWT_SECRET: joi.string().required()
  })
  .unknown(true);

const parsedNatsServers = process.env.NATS_SERVERS?.split(',').map((url) =>
  url.replace('localhost', '127.0.0.1'),
);

const { error, value } = envSchema.validate({
  ...process.env,
  NATS_SERVERS: parsedNatsServers,
});

if (error) {
  throw new RpcException({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    message: error,
  });
}

const envsValue: IEnvs = value;

export const envs = {
  PORT: envsValue.PORT,
  NATS_SERVER: envsValue.NATS_SERVERS,
  NATS_SERVICE: envsValue.NATS_SERVICE,
  DATABASE_URL: envsValue.DATABASE_URL,
  JWT_SECRET: envsValue.JWT_SECRET
};
