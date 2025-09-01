import { PassportStrategy } from "@nestjs/passport";
import { Strategy, VerifyCallback } from "passport-google-oauth20";
import { Injectable } from "@nestjs/common";
import { UsuariosService } from "src/usuarios/usuarios.service";

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
    constructor(private readonly usuariosService: UsuariosService) {
        super({
             
            clientID: /*Introduce tu cliente id*/ '',
            clientSecret: /*Introduce tu cliente secreto*/ '',
            callbackURL: /*Introduce tu callbackURL*/'',
            scope: ['email', 'profile']
        })
    }

    async validate(accesToken: string, refreshToken: string, profile: any, done: VerifyCallback): Promise<any> {
        const { emails, displayName } = profile
        const correo = emails[0].value
        let usuario = await this.usuariosService.findByCorreo(correo)
        if (!usuario) {
            usuario = await this.usuariosService.crearDesdeGoogle({
                Nombreusu: displayName,
                correo,
                confirmado: true
            })
        }
        done(null, usuario)
    }
}